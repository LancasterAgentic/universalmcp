<?php
/**
 * Clean up plugin options on uninstall.
 *
 * @package UniversalMcp
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'umcp_endpoint_mode' );
