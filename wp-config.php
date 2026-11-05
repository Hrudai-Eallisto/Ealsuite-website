<?php
/**
 * ealsuite.com — clean configuration (rebuild 2026-11).
 *
 * Fill the CHANGE_ME values ON THE SERVER, never in a synced/committed copy:
 *   - DB_* : the NEW database user created during credential rotation
 *   - keys/salts: `wp config shuffle-salts`, or paste from https://api.wordpress.org/secret-key/1.1/salt/
 */

// ** Database ** //
define( 'DB_NAME', 'CHANGE_ME' );
define( 'DB_USER', 'CHANGE_ME' );
define( 'DB_PASSWORD', 'CHANGE_ME' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );

// ** Authentication keys and salts ** //
define( 'AUTH_KEY',         'CHANGE_ME' );
define( 'SECURE_AUTH_KEY',  'CHANGE_ME' );
define( 'LOGGED_IN_KEY',    'CHANGE_ME' );
define( 'NONCE_KEY',        'CHANGE_ME' );
define( 'AUTH_SALT',        'CHANGE_ME' );
define( 'SECURE_AUTH_SALT', 'CHANGE_ME' );
define( 'LOGGED_IN_SALT',   'CHANGE_ME' );
define( 'NONCE_SALT',       'CHANGE_ME' );

$table_prefix = 'wp_';

// ** Security ** //
// No plugin/theme installs, updates or file edits from wp-admin. A stolen admin
// login can no longer drop code on the server. Update via WP Toolkit / WP-CLI.
define( 'DISALLOW_FILE_MODS', true );
define( 'DISALLOW_FILE_EDIT', true );
define( 'FORCE_SSL_ADMIN', true );

// ** Performance / housekeeping ** //
define( 'WP_CACHE', true );            // LiteSpeed Cache
define( 'WP_POST_REVISIONS', 5 );
define( 'AUTOSAVE_INTERVAL', 120 );
define( 'EMPTY_TRASH_DAYS', 7 );
define( 'WP_MEMORY_LIMIT', '256M' );
define( 'DISABLE_WP_CRON', true );     // real cron: see _rebuild/README.md

// ** Debugging ** //
define( 'WP_DEBUG', false );
define( 'WP_DEBUG_LOG', false );
define( 'WP_DEBUG_DISPLAY', false );

/* That's all, stop editing! Happy publishing. */

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

require_once ABSPATH . 'wp-settings.php';
