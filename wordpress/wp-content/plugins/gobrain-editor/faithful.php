<?php
defined('ABSPATH') || exit;
function gb_reference_schema() {
    static $schema;
    if ($schema === null) { $file=get_theme_root().'/gobrain-faithful/copy-schema.json'; $schema=is_file($file)?json_decode(file_get_contents($file),true):[]; }
    return $schema ?: [];
}
function gb_reference_fields($scope) { return gb_reference_schema()[$scope] ?? []; }
function gb_reference_inputs($scope,$values,$prefix='gb_copy') {
    $opened=false;
    $fields=gb_reference_fields($scope);foreach($fields as $i=>$candidate)if($candidate['heading']==='H1'){$fields=array_merge(array_slice($fields,$i),array_slice($fields,0,$i));break;}
    foreach ($fields as $field) {
        if (!preg_match('/\p{L}/u',$field['default']) || mb_strlen(trim($field['default']))<4) continue;
        if (!$opened || in_array($field['heading'],['H1','H2'],true)) {
            if ($opened) echo '</details>';
            echo '<details class="gb-copy-section" '.(!$opened?'open':'').'><summary>'.esc_html($field['heading']?trim($field['default']):'Teksty wprowadzające').'</summary>';
            $opened=true;
        }
        gb_field_input($field['key'],$field['label'],mb_strlen($field['default'])>100?'textarea':'text',$values[$field['key']]??$field['default'],$prefix);
    }
    if ($opened) echo '</details>';
}
function gb_reference_editor($scope,$id) {
    if (!current_user_can('edit_post',$id)) return;
    if (isset($_POST['gb_reference_save'])) {
        check_admin_referer('gb_reference_'.$id);
        $input=isset($_POST['gb_copy'])&&is_array($_POST['gb_copy'])?wp_unslash($_POST['gb_copy']):[];
        $copy=get_post_meta($id,'gb_copy',true);$copy=is_array($copy)?$copy:[];
        foreach(gb_reference_fields($scope) as $field) if(array_key_exists($field['key'],$input)) { $value=sanitize_textarea_field($input[$field['key']]);if(trim($value)===trim($field['default']))unset($copy[$field['key']]);else $copy[$field['key']]=$value; }
        update_post_meta($id,'gb_copy',$copy);
        echo '<div class="notice notice-success"><p>Zmiany zostały zapisane.</p></div>';
    }
    echo '<div class="wrap gb-admin"><p class="gb-admin-brand">GoBrain / Oryginalne treści</p><h1>Edytuj treści strony</h1><p class="gb-admin-lead">Teksty pochodzą z Twojego projektu. Rozwiń sekcję, popraw wybrane pole i zapisz zmiany.</p><form method="post" class="gb-admin-form">';
    wp_nonce_field('gb_reference_'.$id);gb_reference_inputs($scope,get_post_meta($id,'gb_copy',true)?:[]);
    submit_button('Zapisz zmiany','primary','gb_reference_save');
    echo '<a class="button" href="'.esc_url(get_permalink($id)).'" target="_blank">Zobacz stronę</a></form></div>';
}
add_action('add_meta_boxes_page',function($post){
    if(get_template()!=='gobrain-faithful')return;
    remove_meta_box('gb-details','page','normal');
    add_meta_box('gb-original-copy','Oryginalne treści GoBrain',function($post){
        wp_nonce_field('gb_original_copy_'.$post->ID,'gb_original_nonce');
        gb_reference_inputs(get_post_meta($post->ID,'gb_copy_scope',true),get_post_meta($post->ID,'gb_copy',true)?:[]);
    },'page','normal','high');
});
add_action('init',function(){if(get_template()==='gobrain-faithful')remove_post_type_support('page','editor');},30);
add_filter('use_block_editor_for_post_type',function($use,$type){return get_template()==='gobrain-faithful'&&$type==='page'?false:$use;},10,2);
add_action('save_post',function($id,$post){
    if(defined('DOING_AUTOSAVE')&&DOING_AUTOSAVE)return;
    if(!current_user_can('edit_post',$id))return;
    if(isset($_POST['gb_original_nonce'])&&wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['gb_original_nonce'])),'gb_original_copy_'.$id)){
        $scope=get_post_meta($id,'gb_copy_scope',true);$copy=get_post_meta($id,'gb_copy',true);$copy=is_array($copy)?$copy:[];
        $input=isset($_POST['gb_copy'])&&is_array($_POST['gb_copy'])?wp_unslash($_POST['gb_copy']):[];
        foreach(gb_reference_fields($scope)as$field)if(array_key_exists($field['key'],$input)){$value=sanitize_textarea_field($input[$field['key']]);if(trim($value)===trim($field['default']))unset($copy[$field['key']]);else $copy[$field['key']]=$value;}
        update_post_meta($id,'gb_copy',$copy);
    }
    if(get_template()==='gobrain-faithful'&&in_array($post->post_type,['post','gb_program','gb_product'],true)&&!defined('GB_REFERENCE_SEEDING'))update_post_meta($id,'gb_cms_edited',1);
},30,2);
add_action('admin_head',function(){echo '<style>.gb-copy-section{border-bottom:1px solid #dce3ec;padding:18px 0}.gb-copy-section>summary{font-size:16px;font-weight:650;cursor:pointer;line-height:1.4}.gb-copy-section[open]>summary{margin-bottom:22px}.gb-copy-section .gb-field{margin:18px 0}.gb-copy-section label{font-size:12px;color:#536174}</style>';});

