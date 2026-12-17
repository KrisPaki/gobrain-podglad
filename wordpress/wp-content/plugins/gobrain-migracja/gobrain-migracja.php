<?php
/**
 * Plugin Name: GoBrain — migracja i bezpieczeństwo
 * Description: Przekierowania 301 starych adresów, jeden adres kanoniczny, przełącznik indeksowania, wysyłka formularzy, walidacja cen i linków zakupu, zabezpieczenia.
 * Version: 1.0.0
 * Requires PHP: 8.0
 */
defined('ABSPATH') || exit;

/* ───────── 1. Indeksowanie w Google: jeden przełącznik ─────────
 * Ustawienia → Czytanie → „Proś wyszukiwarki o nieindeksowanie” (blog_public).
 * Przed przełączeniem na gobrain.pl: zaznaczone (podgląd). Po przełączeniu: odznaczyć. */
function gb_is_indexable(): bool { return (bool) get_option('blog_public'); }

/* ───────── 2. Jeden adres kanoniczny ─────────
 * Gotowy HTML strony ma już swój canonical; WordPress nie dodaje drugiego. */
remove_action('wp_head', 'rel_canonical');
remove_action('wp_head', 'wp_shortlink_wp_head');
add_filter('wpseo_canonical', '__return_false'); // gdyby kiedyś włączono Yoast

/* ───────── 3. Przekierowania 301 ───────── */
function gb_redirect_map(): array {
    static $map = null;
    if ($map === null) {
        $json = file_get_contents(__DIR__ . '/redirects.json');
        $map = $json ? (json_decode($json, true) ?: []) : [];
    }
    return $map;
}
add_action('template_redirect', function () {
    $path = rawurldecode((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH));
    $key = rtrim($path, '/');
    $map = gb_redirect_map();
    if ($key !== '' && isset($map[$key])) {
        wp_safe_redirect(home_url($map[$key]), 301, 'GoBrain');
        exit;
    }
    // Duplikaty z nowymi ścieżkami: /blog/{slug} i /programy-edukacyjne/{slug} oraz /programy/{slug} → stary adres.
    if (preg_match('#^/(blog|programy-edukacyjne|programy)/([^/]+)/?$#', $path, $m) && is_singular(['post', 'gb_program'])) {
        $target = get_permalink(get_queried_object_id());
        if ($target && untrailingslashit(wp_make_link_relative($target)) !== untrailingslashit($path)) {
            wp_safe_redirect($target, 301, 'GoBrain');
            exit;
        }
    }
    // Archiwa autorów zdradzają login – przekierowanie na stronę główną.
    if (is_author() || isset($_GET['author'])) {
        wp_safe_redirect(home_url('/'), 301, 'GoBrain');
        exit;
    }
}, 1);

/* ───────── 4. Zabezpieczenia ───────── */
add_filter('xmlrpc_enabled', '__return_false');
add_filter('rest_endpoints', function ($endpoints) {
    if (!is_user_logged_in()) {
        unset($endpoints['/wp/v2/users'], $endpoints['/wp/v2/users/(?P<id>[\d]+)']);
    }
    return $endpoints;
});
add_action('admin_menu', function () {
    remove_menu_page('edit-comments.php'); // strona nie używa komentarzy
}, 99);
add_filter('comments_open', '__return_false');

/* ───────── 5. Walidacja oferty: cena > 0, link zakupu tylko z automater.pl ───────── */
// save_post z priorytetem 20 – po zapisie pól przez wtyczkę gobrain-editor (priorytet 10).
add_action('save_post', function ($id) {
    if (get_post_type($id) !== 'gb_product' || (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) || wp_is_post_revision($id)) return;
    $price = get_post_meta($id, 'price', true);
    $url = (string) get_post_meta($id, 'payment_url', true);
    $errors = [];
    if ($price === '' || (float) $price <= 0) $errors[] = 'Cena musi być większa od zera – poprzednia cena została zachowana.';
    if ($url !== '' && !preg_match('#^https://(www\.)?automater\.pl/#', $url)) $errors[] = 'Link zakupu musi prowadzić do automater.pl – poprzedni link został zachowany.';
    if ($errors) {
        $prev = get_post_meta($id, 'gb_last_valid', true) ?: [];
        if ($price === '' || (float) $price <= 0) update_post_meta($id, 'price', $prev['price'] ?? '');
        if ($url !== '' && !preg_match('#^https://(www\.)?automater\.pl/#', $url)) update_post_meta($id, 'payment_url', $prev['payment_url'] ?? '');
        set_transient('gb_offer_errors_' . get_current_user_id(), $errors, 60);
    }
    update_post_meta($id, 'gb_last_valid', ['price' => get_post_meta($id, 'price', true), 'payment_url' => get_post_meta($id, 'payment_url', true)]);
}, 20);
add_action('admin_notices', function () {
    $errors = get_transient('gb_offer_errors_' . get_current_user_id());
    if (!$errors) return;
    delete_transient('gb_offer_errors_' . get_current_user_id());
    echo '<div class="notice notice-error"><p><strong>Nie zapisano części zmian:</strong></p><ul>';
    foreach ($errors as $e) echo '<li>' . esc_html($e) . '</li>';
    echo '</ul></div>';
});
// Adres strony (slug) oferty jest używany w kodzie – zablokowany przed przypadkową zmianą.
add_filter('wp_insert_post_data', function ($data, $postarr) {
    if (($data['post_type'] ?? '') === 'gb_product' && !empty($postarr['ID'])) {
        $old = get_post_field('post_name', (int) $postarr['ID']);
        if ($old) $data['post_name'] = $old;
    }
    return $data;
}, 10, 2);

/* ───────── 6. Formularze (kontakt, Provider, warsztat Karta Mowy) ───────── */
add_action('admin_init', function () {
    register_setting('general', 'gb_form_recipient', ['type' => 'string', 'sanitize_callback' => 'sanitize_email', 'default' => get_option('admin_email')]);
    add_settings_field('gb_form_recipient', 'GoBrain: e-mail na zgłoszenia z formularzy', function () {
        echo '<input type="email" name="gb_form_recipient" class="regular-text" value="' . esc_attr(get_option('gb_form_recipient', get_option('admin_email'))) . '">';
        echo '<p class="description">Tu przychodzą wiadomości z formularza kontaktowego, zgłoszenia na szkolenie Provider i warsztat Karta Mowy.</p>';
    }, 'general');
});
add_action('rest_api_init', function () {
    register_rest_route('gobrain/v1', '/form', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => 'gb_handle_form',
    ]);
});
function gb_handle_form(WP_REST_Request $req) {
    $kinds = ['kontakt' => 'Wiadomość ze strony', 'provider' => 'Zgłoszenie: szkolenie Provider', 'karta-mowy-warsztat' => 'Zgłoszenie: warsztat Karta Mowy'];
    $kind = (string) $req->get_param('kind');
    $f = (array) $req->get_param('fields');
    if (!isset($kinds[$kind])) return new WP_REST_Response(['message' => 'Nieznany formularz'], 400);
    if (!empty($f['website'])) return new WP_REST_Response(['ok' => true], 200); // pole-pułapka: bot
    $ip = sanitize_text_field($_SERVER['REMOTE_ADDR'] ?? '');
    $rk = 'gb_form_rl_' . md5($ip);
    $count = (int) get_transient($rk);
    if ($count >= 5) return new WP_REST_Response(['message' => 'Za dużo zgłoszeń – spróbuj za kilka minut'], 429);
    set_transient($rk, $count + 1, 10 * MINUTE_IN_SECONDS);

    $email = sanitize_email($f['email'] ?? '');
    $name = sanitize_text_field($f['name'] ?? '');
    if (!$name || !is_email($email)) return new WP_REST_Response(['message' => 'Podaj imię i poprawny adres e-mail'], 422);

    $labels = ['name' => 'Imię i nazwisko', 'email' => 'E-mail', 'phone' => 'Telefon', 'subject' => 'Temat', 'zawod' => 'Zawód / specjalizacja', 'message' => 'Wiadomość', 'zgoda' => 'Zgoda RODO'];
    $lines = [];
    foreach ($labels as $k => $label) if (!empty($f[$k])) $lines[] = $label . ': ' . sanitize_textarea_field((string) $f[$k]);
    $body = implode("\n", $lines) . "\n\n— wysłano ze strony " . home_url('/') . ' ' . wp_date('Y-m-d H:i');

    $to = get_option('gb_form_recipient', get_option('admin_email'));
    $ok = wp_mail($to, '[GoBrain] ' . $kinds[$kind] . ' – ' . $name, $body, ['Reply-To: ' . $name . ' <' . $email . '>']);
    if (!$ok) return new WP_REST_Response(['message' => 'Serwer poczty nie przyjął wiadomości'], 500);
    wp_mail($email, 'GoBrain – potwierdzenie: ' . $kinds[$kind], "Dzień dobry,\n\ndziękujemy za wiadomość. Odpowiemy najszybciej, jak to możliwe.\n\nKopia zgłoszenia:\n\n" . $body . "\n\nZespół GoBrain");
    return new WP_REST_Response(['ok' => true], 200);
}
/** Dane dla przeglądarki: adres formularzy (dokładane do window.GoBrainCMS przez motyw). */
function gb_forms_config(): array {
    return ['endpoint' => esc_url_raw(rest_url('gobrain/v1/form'))];
}
