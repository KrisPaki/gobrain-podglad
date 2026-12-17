<?php
/**
 * Plugin Name: GoBrain — prosty panel treści
 * Description: Oferta, programy, FAQ i edycja strony głównej bez płatnych dodatków.
 * Version: 0.2.0
 * Requires PHP: 8.0
 */
defined('ABSPATH') || exit;
require_once __DIR__.'/faithful.php';

function gb_home_defaults() {
    return [
        'title' => 'Trening słuchowy dla dzieci — GoBrain',
        'lead' => 'Ćwiczenia słuchowe, które angażują przez zabawę. Poznaj ITS GoBrain i wybierz rozwiązanie do pracy w domu, gabinecie lub placówce edukacyjnej.',
        'hero' => 'hero-child-headphones-CIm79p7c.webp',
        'author_title' => 'Za GoBrain stoi doświadczenie.',
        'author_text' => 'Poznaj mgr Anetę Pakiełę — autorkę metody GoBrain. Zobacz, jak powstały programy i jak możesz wykorzystać je w codziennej pracy z dzieckiem.',
    ];
}
function gb_home() { return wp_parse_args(get_option('gb_home', []), gb_home_defaults()); }

add_action('init', function () {
    foreach ([
        'gb_product' => ['Oferta i ceny', 'Oferta', 'dashicons-tag', false],
        'gb_program' => ['Programy edukacyjne', 'Program', 'dashicons-welcome-learn-more', true],
        'gb_faq' => ['Pytania i odpowiedzi', 'Pytanie', 'dashicons-editor-help', false],
    ] as $key => $label) {
        register_post_type($key, [
            'labels' => ['name' => $label[0], 'singular_name' => $label[1], 'add_new_item' => 'Dodaj: '.$label[1], 'edit_item' => 'Edytuj: '.$label[1], 'add_new' => 'Dodaj', 'all_items' => $label[0]],
            'public' => $label[3], 'show_ui' => true, 'show_in_menu' => 'gobrain',
            'show_in_rest' => $key === 'gb_program', 'menu_icon' => $label[2],
            'supports' => $key === 'gb_program' ? ['title', 'editor', 'excerpt', 'revisions'] : ['title', 'revisions'],
            'capability_type' => 'post', 'map_meta_cap' => true,
            'rewrite' => $label[3] ? ['slug' => 'programy', 'with_front' => false] : false,
        ]);
    }
    add_rewrite_rule('^archiwa/([0-9]+)/?$', 'index.php?gb_old_article=$matches[1]', 'top');
    add_rewrite_rule('^product/([^/]+)/?$', 'index.php?gb_old_program=product/$matches[1]', 'top');
    add_rewrite_rule('^pegobrain/([^/]+)/?$', 'index.php?gb_old_program=pegobrain/$matches[1]', 'top');
    foreach (['its-school'=>'its-preschool','karta-mowy'=>'kartamowy','programy-edukacyjne'=>'pegobrain','faq'=>'pytania_faq'] as $old=>$new) add_rewrite_rule('^'.$old.'/?$', 'index.php?pagename='.$new, 'top');
    add_rewrite_rule('^blog/([^/]+)/?$', 'index.php?post_type=post&name=$matches[1]', 'top');
    add_rewrite_rule('^programy-edukacyjne/([^/]+)/?$', 'index.php?post_type=gb_program&name=$matches[1]', 'top');
});
add_filter('query_vars', function ($vars) { return array_merge($vars, ['gb_old_article', 'gb_old_program']); });
add_filter('request', function ($vars) {
    foreach (['gb_old_article' => ['post', 'legacy_id'], 'gb_old_program' => ['gb_program', 'legacy_path']] as $query => $config) {
        if (empty($vars[$query])) continue;
        $items = get_posts(['post_type' => $config[0], 'post_status' => 'publish', 'meta_key' => $config[1], 'meta_value' => $vars[$query], 'numberposts' => 1]);
        if ($items) return ['p' => $items[0]->ID, 'post_type' => $config[0]];
        return ['error' => '404'];
    }
    return $vars;
});
add_filter('post_link', function ($url, $post) {
    $legacy = get_post_meta($post->ID, 'legacy_id', true);
    return $legacy ? home_url('/archiwa/'.absint($legacy).'/') : $url;
}, 10, 2);
add_filter('post_type_link', function ($url, $post) {
    $path = get_post_meta($post->ID, 'legacy_path', true);
    return $post->post_type === 'gb_program' && $path ? home_url('/'.trim($path, '/').'/') : $url;
}, 10, 2);

function gb_fields($type) {
    $common = ['subtitle' => ['Krótki opis', 'textarea'], 'image' => ['Zdjęcie', 'image']];
    if ($type === 'gb_product') return $common + [
        'price' => ['Cena brutto (zł)', 'number'],
        'billing' => ['Dopisek przy cenie, np. / rok', 'text'],
        'audience' => ['Dla kogo?', 'text'],
        'features' => ['Co zawiera? Jedna cecha w każdym wierszu', 'textarea'],
        'payment_url' => ['Link zakupu Automater', 'url'],
        'landing_path' => ['Adres strony z opisem, np. /its/', 'text'],
        'order' => ['Kolejność wyświetlania', 'number'],
    ];
    if ($type === 'gb_faq') return ['answer' => ['Odpowiedź', 'textarea'], 'order' => ['Kolejność wyświetlania', 'number']];
    if ($type === 'gb_program') return ['subtitle' => ['Krótki opis', 'textarea'], 'category' => ['Kategoria', 'text'], 'age' => ['Wiek odbiorcy', 'text'], 'payment_url' => ['Link zakupu Automater', 'url'], 'pc_download' => ['Pobieranie na komputer', 'url'], 'android_download' => ['Pobieranie na Android', 'url']];
    return ['lead' => ['Wprowadzenie pod nagłówkiem', 'textarea'], 'image' => ['Zdjęcie wprowadzające', 'image'], 'seo_description' => ['Opis strony w wyszukiwarce', 'textarea']];
}
function gb_field_input($key, $label, $type, $value, $prefix = 'gb_fields') {
    $id = 'gb_'.sanitize_key($key);
    echo '<div class="gb-field"><label for="'.esc_attr($id).'">'.esc_html($label).'</label>';
    if ($type === 'textarea') echo '<textarea id="'.esc_attr($id).'" name="'.esc_attr($prefix.'['.$key.']').'" rows="4">'.esc_textarea($value).'</textarea>';
    else {
        echo '<div class="gb-input-row"><input id="'.esc_attr($id).'" type="'.($type === 'image' ? 'text' : esc_attr($type)).'" name="'.esc_attr($prefix.'['.$key.']').'" value="'.esc_attr($value).'" '.($type === 'number' ? 'min="0" step="0.01"' : '').'>';
        if ($type === 'image') echo '<button type="button" class="button gb-choose-image" data-target="'.esc_attr($id).'">Wybierz zdjęcie</button>';
        echo '</div>';
    }
    if ($key === 'payment_url') echo '<p class="description">Zmiana ceny na stronie nie zmienia kwoty pobieranej przez Automater. Kwotę w Automater aktualizujesz osobno.</p>';
    echo '</div>';
}
add_action('add_meta_boxes', function () {
    foreach (['gb_product', 'gb_program', 'gb_faq', 'page'] as $type) add_meta_box('gb-details', $type === 'page' ? 'Treści GoBrain' : 'Informacje do wyświetlenia na stronie', function ($post) {
        wp_nonce_field('gb_save_details', 'gb_details_nonce');
        foreach (gb_fields($post->post_type) as $key => $field) gb_field_input($key, $field[0], $field[1], get_post_meta($post->ID, $key, true));
    }, $type, 'normal', 'high');
});
add_action('save_post', function ($id) {
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!isset($_POST['gb_details_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['gb_details_nonce'])), 'gb_save_details') || !current_user_can('edit_post', $id)) return;
    $input = isset($_POST['gb_fields']) && is_array($_POST['gb_fields']) ? wp_unslash($_POST['gb_fields']) : [];
    foreach (gb_fields(get_post_type($id)) as $key => $field) {
        if (!array_key_exists($key, $input)) continue;
        $value = $field[1] === 'url' ? esc_url_raw($input[$key]) : ($field[1] === 'textarea' ? sanitize_textarea_field($input[$key]) : sanitize_text_field($input[$key]));
        if ($field[1] === 'number') $value = is_numeric($value) ? max(0, (float) $value) : '';
        update_post_meta($id, $key, $value);
    }
});

add_action('admin_menu', function () {
    add_menu_page('GoBrain', 'GoBrain', 'edit_pages', 'gobrain', 'gb_dashboard', 'dashicons-lightbulb', 2);
    add_submenu_page('gobrain', 'Start', 'Start', 'edit_pages', 'gobrain', 'gb_dashboard');
    add_submenu_page('gobrain', 'Strona główna', 'Strona główna', 'edit_pages', 'gobrain-home', 'gb_home_screen');
});
function gb_dashboard() {
    if (!current_user_can('edit_pages')) return;
    echo '<div class="wrap gb-admin"><p class="gb-admin-brand">GoBrain / Twoje treści</p><h1>Dzień dobry! Co dziś zmieniamy?</h1><p class="gb-admin-lead">Wybierz obszar. Zmieniasz treść, a wygląd strony pozostaje spójny.</p><div class="gb-admin-grid">';
    foreach ([
        ['Strona główna', 'Nagłówek, wprowadzenie, zdjęcie i opis autorki.', 'admin.php?page=gobrain-home', 'dashicons-admin-home'],
        ['Oferta i ceny', 'Ceny, opisy licencji i linki do zakupu.', 'edit.php?post_type=gb_product', 'dashicons-tag'],
        ['Programy edukacyjne', 'Opisy programów, kategorie i pliki do pobrania.', 'edit.php?post_type=gb_program', 'dashicons-welcome-learn-more'],
        ['Blog', 'Dodaj poradnik lub popraw istniejący artykuł.', 'edit.php', 'dashicons-edit-page'],
        ['Pytania i odpowiedzi', 'Dodawaj i aktualizuj odpowiedzi dla klientów.', 'edit.php?post_type=gb_faq', 'dashicons-editor-help'],
        ['Pozostałe strony', 'Opisy ITS, oferty dla szkół i kontakt.', 'edit.php?post_type=page', 'dashicons-admin-page'],
    ] as $card) echo '<a class="gb-admin-card" href="'.esc_url(admin_url($card[2])).'"><span class="dashicons '.esc_attr($card[3]).'"></span><h2>'.esc_html($card[0]).'</h2><p>'.esc_html($card[1]).'</p></a>';
    echo '</div><a class="button button-primary" target="_blank" href="'.esc_url(home_url('/')).'">Zobacz stronę</a><p class="description">Lokalna wersja testowa. Zapisane tutaj zmiany nie wpływają na gobrain.pl.</p></div>';
    if (defined('GB_LOCAL_PREVIEW') && GB_LOCAL_PREVIEW && current_user_can('manage_options')) echo '<p style="margin-left:42px"><a class="button" href="'.esc_url(wp_nonce_url(admin_url('admin-post.php?action=gb_preview_editor'), 'gb_preview_editor')).'">Pokaż panel z uprawnieniami Anety</a></p>';
}
// This helper exists only in the local sandbox and switches to fewer privileges.
add_action('admin_post_gb_preview_editor', function () {
    if (!defined('GB_LOCAL_PREVIEW') || !GB_LOCAL_PREVIEW || !current_user_can('manage_options')) wp_die('Brak dostępu.');
    check_admin_referer('gb_preview_editor');
    $editor = get_user_by('login', 'aneta-podglad');
    if (!$editor || !in_array('editor', $editor->roles, true)) wp_die('Brak konta redaktora.');
    wp_set_current_user($editor->ID); wp_set_auth_cookie($editor->ID);
    wp_safe_redirect(admin_url('admin.php?page=gobrain')); exit;
});
add_action('admin_menu', function () {
    global $submenu;
    if (!isset($submenu['gobrain'])) return;
    usort($submenu['gobrain'], function ($a, $b) {
        $order = ['gobrain'=>0,'gobrain-home'=>1,'edit.php?post_type=gb_product'=>2,'edit.php?post_type=gb_program'=>3,'edit.php?post_type=gb_faq'=>4];
        return ($order[$a[2]] ?? 10) <=> ($order[$b[2]] ?? 10);
    });
}, 99);
add_action('admin_init', function () {
    register_setting('gb_home_group', 'gb_home', ['sanitize_callback' => function ($input) {
        $clean = [];
        foreach (gb_home_defaults() as $key => $default) $clean[$key] = isset($input[$key]) ? sanitize_textarea_field($input[$key]) : $default;
        return $clean;
    }]);
});
add_filter('option_page_capability_gb_home_group', fn() => 'edit_pages');
function gb_home_screen() {
    if (!current_user_can('edit_pages')) return;
    if (get_template()==='gobrain-faithful') { gb_reference_editor('pages/HomePage.tsx',(int)get_option('page_on_front')); return; }
    echo '<div class="wrap gb-admin"><p class="gb-admin-brand">GoBrain / Strona główna</p><h1>Edytuj stronę główną</h1><p class="gb-admin-lead">Wpisz tekst, zapisz zmiany i sprawdź podgląd strony.</p>';
    settings_errors();
    echo '<form method="post" action="options.php" class="gb-admin-form">'; settings_fields('gb_home_group');
    $values = gb_home();
    foreach (['title' => ['Główny nagłówek (H1)', 'text'], 'lead' => ['Tekst pod nagłówkiem', 'textarea'], 'hero' => ['Zdjęcie główne', 'image'], 'author_title' => ['Nagłówek sekcji autorki', 'text'], 'author_text' => ['Opis autorki', 'textarea']] as $key => $field) gb_field_input($key, $field[0], $field[1], $values[$key], 'gb_home');
    submit_button('Zapisz zmiany');
    echo '<a href="'.esc_url(home_url('/')).'" target="_blank" class="button">Zobacz stronę</a></form></div>';
}
add_action('admin_enqueue_scripts', function () {
    wp_enqueue_media();
    wp_add_inline_script('media-editor', "document.addEventListener('click',function(e){const b=e.target.closest('.gb-choose-image');if(!b)return;const frame=wp.media({title:'Wybierz zdjęcie',button:{text:'Użyj zdjęcia'},multiple:false});frame.on('select',function(){document.getElementById(b.dataset.target).value=frame.state().get('selection').first().toJSON().url;});frame.open();});");
});
add_action('admin_head', function () {
    echo '<style>.gb-admin{max-width:1120px;padding:30px 22px}.gb-admin h1{font-size:32px;font-weight:650;line-height:1.3}.gb-admin-brand{font-weight:650;color:#0066cc;font-size:15px}.gb-admin-lead{font-size:17px;color:#536174;margin:16px 0 30px}.gb-admin-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin-bottom:28px}.gb-admin-card{background:#fff;border:1px solid #dce3ec;border-radius:12px;padding:26px;text-decoration:none;color:#17212e}.gb-admin-card:hover{border-color:#0066cc;box-shadow:0 0 0 1px #0066cc}.gb-admin-card .dashicons{font-size:27px;color:#0066cc;width:30px;height:30px}.gb-admin-card h2{font-size:20px;margin:18px 0 8px}.gb-admin-card p{color:#536174;font-size:14px}.gb-admin-form{max-width:800px;background:#fff;padding:30px;border:1px solid #dce3ec;border-radius:12px}.gb-field{margin:12px 0 24px;max-width:850px}.gb-field label{display:block;font-weight:600;font-size:14px;margin-bottom:9px}.gb-field input,.gb-field textarea{width:100%;padding:10px 12px;border-color:#b4c0cf}.gb-field textarea{min-height:110px}.gb-input-row{display:flex;gap:10px}.gb-input-row input{flex:1;min-width:0}.gb-input-row .button{align-self:start}.gb-field .description{margin:8px 0}.gb-admin-form .submit{display:inline-block;padding:0;margin-right:10px}</style>';
});
add_filter('enter_title_here', function ($title, $post) { return $post->post_type === 'gb_faq' ? 'Sformułuj pytanie' : $title; }, 10, 2);
add_filter('manage_gb_product_posts_columns', function ($columns) { $columns['gb_price'] = 'Cena brutto'; return $columns; });
add_action('manage_gb_product_posts_custom_column', function ($column, $id) { if ($column === 'gb_price') { $value = get_post_meta($id, 'price', true); echo $value !== '' ? esc_html(number_format((float) $value, 0, ',', ' ').' zł '.get_post_meta($id, 'billing', true)) : '—'; } }, 10, 2);
add_filter('block_editor_settings_all', function ($settings) { if (!current_user_can('edit_theme_options')) { $settings['canLockBlocks'] = false; $settings['codeEditingEnabled'] = false; } return $settings; });
add_filter('pre_wp_mail', function ($return) { return defined('GB_LOCAL_PREVIEW') && GB_LOCAL_PREVIEW ? true : $return; });

