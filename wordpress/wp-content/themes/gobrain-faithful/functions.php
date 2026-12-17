<?php
defined('ABSPATH') || exit;
add_filter('show_admin_bar','__return_false');
function gb_reference_payload(){
    $payload=['copy'=>[],'offers'=>[],'faq'=>[],'routes'=>[],'blog'=>[],'programs'=>[],'blogSlugs'=>[],'programSlugs'=>[]];
    foreach(get_posts(['post_type'=>'page','numberposts'=>-1,'post_status'=>'publish'])as$page){$scope=get_post_meta($page->ID,'gb_copy_scope',true);if($scope)$payload['copy'][$scope]=get_post_meta($page->ID,'gb_copy',true)?:new stdClass();}
    foreach(get_posts(['post_type'=>'gb_product','numberposts'=>-1,'post_status'=>'publish'])as$p){$meta=fn($key)=>get_post_meta($p->ID,$key,true);$payload['offers'][$p->post_name]=['price'=>$meta('price'),'title'=>$p->post_title,'subtitle'=>$meta('subtitle'),'features'=>explode("\n",$meta('features')),'audience'=>$meta('audience'),'payment_url'=>$meta('payment_url'),'edited'=>(bool)$meta('gb_cms_edited')];}
    foreach(get_posts(['post_type'=>'gb_faq','numberposts'=>-1,'meta_key'=>'order','orderby'=>'meta_value_num','order'=>'ASC'])as$p)$payload['faq'][]=['question'=>$p->post_title,'answer'=>get_post_meta($p->ID,'answer',true)];
    foreach(get_posts(['post_type'=>'post','numberposts'=>-1])as$p){$slug=$p->post_name;$id=get_post_meta($p->ID,'legacy_id',true);$payload['blogSlugs'][(string)$id]=$slug;$payload['routes']['/blog/'.$slug]=wp_make_link_relative(get_permalink($p));if(is_singular('post')&&get_queried_object_id()===$p->ID)$payload['blog'][$slug]=['html'=>apply_filters('the_content',$p->post_content),'edited'=>(bool)get_post_meta($p->ID,'gb_cms_edited',true)];}
    foreach(get_posts(['post_type'=>'gb_program','numberposts'=>-1])as$p){$slug=$p->post_name;$route=get_post_meta($p->ID,'legacy_path',true);$payload['programSlugs'][basename($route)]=$slug;$payload['routes']['/programy-edukacyjne/'.$slug]=wp_make_link_relative(get_permalink($p));if(is_singular('gb_program')&&get_queried_object_id()===$p->ID)$payload['programs'][$slug]=['html'=>apply_filters('the_content',$p->post_content),'edited'=>(bool)get_post_meta($p->ID,'gb_cms_edited',true)];}
    return $payload;
}
function gb_reference_html($html,$payload){
    $copy=[];foreach($payload['copy']as$scope=>$values)foreach((array)$values as$key=>$value)$copy[$key]=$value;
    $html=preg_replace_callback('/__GB_COPY_([a-f0-9]+)__([\s\S]*?)__GB_COPY_END__/',fn($m)=>array_key_exists($m[1],$copy)?esc_html($copy[$m[1]]):$m[2],$html);
    $html=preg_replace_callback('/__GB_PRICE_([a-z0-9-]+)__([\s\S]*?)__GB_PRICE_END__/',function($m)use($payload){$price=$payload['offers'][$m[1]]['price']??null;return $price===null?$m[2]:preg_replace('/\d(?:[\d ]*\d)?/',esc_html((string)$price),$m[2],1);},$html);
    foreach(['BLOG'=>'blog','PROGRAM'=>'programs']as$marker=>$type)$html=preg_replace_callback('/__GB_'.$marker.'_([a-z0-9-]+)__([\s\S]*?)__GB_'.$marker.'_END__/',function($m)use($payload,$type){$item=$payload[$type][$m[1]]??[];return !empty($item['edited'])?$item['html']:$m[2];},$html);
    $html=preg_replace_callback('/\{cena:([a-z0-9-]+)\}/',function($m)use($payload){$p=$payload['offers'][$m[1]]['price']??null;return $p===null||$p===''?$m[0]:esc_html(number_format_i18n((float)$p,0)).'&nbsp;zł';},$html);
    foreach($payload['routes']as$old=>$new)$html=str_replace('href="'.esc_attr($old).'"','href="'.esc_attr($new).'"',$html);
    return $html;
}
