<?php
/**
 * EalSuite block theme.
 *
 * Everything visual lives in theme.json, templates/, parts/ and style.css.
 * This file only adds what blocks can't: front-end CSS, small UI scripts,
 * analytics, and site-wide "no comments".
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'wp_enqueue_scripts', function () {
	$ver = wp_get_theme()->get( 'Version' );
	wp_enqueue_style( 'ealsuite', get_stylesheet_uri(), array(), $ver );
} );

// Same stylesheet in the editor so pages look identical while editing.
add_action( 'after_setup_theme', function () {
	add_theme_support( 'editor-styles' );
	add_editor_style( 'style.css' );
	remove_theme_support( 'core-block-patterns' );
} );

add_action( 'init', function () {
	register_block_style( 'core/details', array( 'name' => 'faq', 'label' => __( 'FAQ', 'ealsuite' ) ) );
	register_block_style( 'core/group', array( 'name' => 'logo-carousel', 'label' => __( 'Logo carousel', 'ealsuite' ) ) );
	register_block_style( 'core/cover', array( 'name' => 'blend', 'label' => __( 'Blend', 'ealsuite' ) ) );
} );

// Sticky-header shadow + logo carousel track (vanilla JS, ~0.5 KB, no jQuery).
add_action( 'wp_footer', function () {
	?>
	<script>
	(function () {
		var h = document.querySelector('.site-header');
		if (h) {
			var onScroll = function () { h.classList.toggle('is-scrolled', window.scrollY > 10); };
			window.addEventListener('scroll', onScroll, { passive: true });
			onScroll();
		}
		document.querySelectorAll('.logo-carousel, .is-style-logo-carousel').forEach(function (c) {
			if (c.querySelector('.logo-track')) return;
			var track = document.createElement('div');
			track.className = 'logo-track';
			while (c.firstChild) track.appendChild(c.firstChild);
			c.appendChild(track);
			var copy = track.cloneNode(true);
			copy.setAttribute('aria-hidden', 'true');
			copy.querySelectorAll('img').forEach(function (i) { i.alt = ''; });
			c.appendChild(copy);
		});
	})();
	</script>
	<?php
}, 20 );

// Ahrefs Web Analytics (previously in Divi → Theme Options → Integration).
add_action( 'wp_head', function () {
	if ( is_user_logged_in() || wp_get_environment_type() !== 'production' ) {
		return;
	}
	echo '<script src="https://analytics.ahrefs.com/analytics.js" data-key="BwGEUxn8VXnwXxtpPRQ4MQ" async></script>' . "\n";
} );

// Comments are not used anywhere on the site (replaces the WPCode snippet).
add_filter( 'comments_open', '__return_false', 20 );
add_filter( 'pings_open', '__return_false', 20 );
add_filter( 'comments_array', '__return_empty_array', 10 );
add_action( 'admin_menu', function () {
	remove_menu_page( 'edit-comments.php' );
} );
add_action( 'init', function () {
	foreach ( get_post_types() as $type ) {
		if ( post_type_supports( $type, 'comments' ) ) {
			remove_post_type_support( $type, 'comments' );
			remove_post_type_support( $type, 'trackbacks' );
		}
	}
}, 100 );
add_action( 'wp_before_admin_bar_render', function () {
	global $wp_admin_bar;
	$wp_admin_bar->remove_menu( 'comments' );
} );

// Trim front-end weight.
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'wlwmanifest_link' );
