<?php
defined('ABSPATH') || exit;
$id=get_queried_object_id();
$route=$id?get_post_meta($id,'gb_reference_route',true):'';
if(is_front_page())$route='/';
$file=get_template_directory().'/dist/'.($route&&$route!=='/'?trim($route,'/').'/':'').'index.html';
if(!is_file($file)||(!$route&&!is_front_page())){status_header(404);echo '<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="robots" content="noindex"><h1>Nie znaleziono strony</h1><p><a href="'.esc_url(home_url('/')).'">GoBrain — strona główna</a></p></html>';return;}
$payload=gb_reference_payload();
$html=gb_reference_html(file_get_contents($file),$payload);
ob_start();wp_head();$head=ob_get_clean();
if(function_exists('gb_forms_config'))$payload['forms']=gb_forms_config();
// Indeksowanie sterowane jednym przełącznikiem: Ustawienia → Czytanie (wtyczka gobrain-migracja).
$robots=get_option('blog_public')?'':'<meta name="robots" content="noindex,nofollow">';
if(!$robots)$html=preg_replace('/<meta name="robots"[^>]*>/','',$html);
$bootstrap=$robots.'<script>window.GoBrainCMS='.wp_json_encode($payload,JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT|JSON_UNESCAPED_UNICODE).';</script>';
$html=str_replace('</head>',$head.$bootstrap.'</head>',$html);
ob_start();wp_footer();$footer=ob_get_clean();
echo str_replace('</body>',$footer.'</body>',$html);
