<?php
/**
 * Plugin Name:       Universal MCP
 * Plugin URI:        https://universalmcp.app/mcp/wordpress
 * Description:       Connect your WordPress site to ChatGPT, Claude, Gemini, Cursor, and other AI assistants using WordPress Application Passwords and Universal MCP.
 * Version:           1.0.0
 * Requires at least: 5.6
 * Requires PHP:      7.4
 * Author:            Lancaster Agentic LLC
 * Author URI:        https://universalmcp.app
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       universal-mcp
 *
 * @package UniversalMcp
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'UMCP_VERSION', '1.0.0' );
define( 'UMCP_OPTION_ENDPOINT_MODE', 'umcp_endpoint_mode' );
define( 'UMCP_WORDPRESS_ENDPOINT', 'https://api.universalmcp.app/mcp/wordpress' );
define( 'UMCP_HUB_ENDPOINT', 'https://api.universalmcp.app/mcp' );
define( 'UMCP_GUIDE_URL', 'https://universalmcp.app/mcp/wordpress' );
define( 'UMCP_CONNECT_URL', 'https://app.universalmcp.app/connect' );

/**
 * Sanitize the preferred MCP endpoint mode setting.
 *
 * @param string $value Raw option value.
 * @return string Sanitized allowlisted mode ('wordpress' or 'hub').
 */
function umcp_sanitize_endpoint_mode( $value ) {
	return 'hub' === $value ? 'hub' : 'wordpress';
}

/**
 * Register plugin settings using the WordPress Settings API (nonce-protected).
 *
 * @return void
 */
function umcp_register_settings() {
	register_setting(
		'umcp_settings_group',
		UMCP_OPTION_ENDPOINT_MODE,
		array(
			'type'              => 'string',
			'sanitize_callback' => 'umcp_sanitize_endpoint_mode',
			'default'           => 'wordpress',
		)
	);
}
add_action( 'admin_init', 'umcp_register_settings' );

/**
 * Register the Tools -> Universal MCP management page.
 *
 * @return void
 */
function umcp_register_tools_page() {
	add_management_page(
		__( 'Universal MCP', 'universal-mcp' ),
		__( 'Universal MCP', 'universal-mcp' ),
		'manage_options',
		'universal-mcp',
		'umcp_render_tools_page'
	);
}
add_action( 'admin_menu', 'umcp_register_tools_page' );

/**
 * Add a quick setup guide link on the Plugins screen.
 *
 * @param array<int, string> $links Existing action links.
 * @return array<int, string> Updated action links.
 */
function umcp_plugin_action_links( $links ) {
	$tools_url = admin_url( 'tools.php?page=universal-mcp' );
	$guide     = sprintf(
		'<a href="%s">%s</a>',
		esc_url( $tools_url ),
		esc_html__( 'Setup Guide', 'universal-mcp' )
	);
	array_unshift( $links, $guide );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'umcp_plugin_action_links' );

/**
 * Enqueue admin CSS and JS strictly on the Tools -> Universal MCP screen.
 *
 * @param string $hook_suffix Current admin page hook suffix.
 * @return void
 */
function umcp_enqueue_admin_assets( $hook_suffix ) {
	if ( 'tools_page_universal-mcp' !== $hook_suffix ) {
		return;
	}

	wp_enqueue_style(
		'umcp-admin-style',
		plugin_dir_url( __FILE__ ) . 'assets/admin.css',
		array(),
		UMCP_VERSION
	);

	wp_enqueue_script(
		'umcp-admin-script',
		plugin_dir_url( __FILE__ ) . 'assets/admin.js',
		array(),
		UMCP_VERSION,
		true
	);
}
add_action( 'admin_enqueue_scripts', 'umcp_enqueue_admin_assets' );

/**
 * Build the canonical MCP client JSON snippet for display.
 *
 * @param string $endpoint_url Allowlisted Universal MCP endpoint URL.
 * @return string Pretty-printed JSON configuration snippet.
 */
function umcp_build_config_snippet( $endpoint_url ) {
	$config = array(
		'mcpServers' => array(
			'universal-mcp' => array(
				'url' => $endpoint_url,
			),
		),
	);
	return (string) wp_json_encode( $config, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES );
}

/**
 * Render the Tools -> Universal MCP setup and readiness page.
 *
 * @return void
 */
function umcp_render_tools_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You do not have permission to access this page.', 'universal-mcp' ) );
	}

	$endpoint_mode = umcp_sanitize_endpoint_mode( get_option( UMCP_OPTION_ENDPOINT_MODE, 'wordpress' ) );
	$endpoint_url  = 'hub' === $endpoint_mode ? UMCP_HUB_ENDPOINT : UMCP_WORDPRESS_ENDPOINT;
	$config_json   = umcp_build_config_snippet( $endpoint_url );

	$site_url       = home_url( '/' );
	$rest_api_url   = rest_url( 'wp/v2/' );
	$is_https       = is_ssl();
	$app_pw_enabled = function_exists( 'wp_is_application_passwords_available' )
		? wp_is_application_passwords_available()
		: false;
	$profile_url    = admin_url( 'profile.php#application-passwords-section' );
	?>
	<div class="wrap umcp-wrap">
		<?php settings_errors(); ?>
		<div class="umcp-hero">
			<div class="umcp-hero-bar" aria-hidden="true"></div>
			<h1><?php echo esc_html__( 'Universal MCP for WordPress', 'universal-mcp' ); ?></h1>
			<p class="umcp-lead">
				<?php
				echo esc_html__(
					'Connect your WordPress site to ChatGPT, Claude, Gemini, Cursor, and other Model Context Protocol (MCP) AI assistants using native WordPress Application Passwords. This plugin makes zero external network requests.',
					'universal-mcp'
				);
				?>
			</p>
			<p class="umcp-cta-row">
				<a class="button button-primary umcp-btn-primary" href="<?php echo esc_url( UMCP_CONNECT_URL ); ?>" target="_blank" rel="noopener noreferrer">
					<?php echo esc_html__( 'Connect WordPress in Universal MCP', 'universal-mcp' ); ?>
				</a>
				<a class="button umcp-btn-secondary" href="<?php echo esc_url( UMCP_GUIDE_URL ); ?>" target="_blank" rel="noopener noreferrer">
					<?php echo esc_html__( 'Read WordPress MCP Guide', 'universal-mcp' ); ?>
				</a>
			</p>
		</div>

		<div class="umcp-grid">
			<section class="umcp-card" aria-labelledby="umcp-readiness-heading">
				<h2 id="umcp-readiness-heading"><?php echo esc_html__( 'Site Readiness Checklist', 'universal-mcp' ); ?></h2>
				<table class="widefat striped umcp-table">
					<tbody>
						<tr>
							<th scope="row"><?php echo esc_html__( 'Site URL', 'universal-mcp' ); ?></th>
							<td><code><?php echo esc_html( $site_url ); ?></code></td>
						</tr>
						<tr>
							<th scope="row"><?php echo esc_html__( 'WordPress REST API', 'universal-mcp' ); ?></th>
							<td><code><?php echo esc_html( $rest_api_url ); ?></code></td>
						</tr>
						<tr>
							<th scope="row"><?php echo esc_html__( 'HTTPS Status', 'universal-mcp' ); ?></th>
							<td>
								<?php if ( $is_https ) : ?>
									<span class="umcp-pill umcp-pill-ok"><?php echo esc_html__( 'HTTPS Active', 'universal-mcp' ); ?></span>
								<?php else : ?>
									<span class="umcp-pill umcp-pill-warn"><?php echo esc_html__( 'HTTPS Recommended for Application Passwords', 'universal-mcp' ); ?></span>
								<?php endif; ?>
							</td>
						</tr>
						<tr>
							<th scope="row"><?php echo esc_html__( 'Application Passwords', 'universal-mcp' ); ?></th>
							<td>
								<?php if ( $app_pw_enabled ) : ?>
									<span class="umcp-pill umcp-pill-ok"><?php echo esc_html__( 'Available', 'universal-mcp' ); ?></span>
								<?php else : ?>
									<span class="umcp-pill umcp-pill-warn"><?php echo esc_html__( 'Unavailable (requires HTTPS or local development mode)', 'universal-mcp' ); ?></span>
								<?php endif; ?>
							</td>
						</tr>
					</tbody>
				</table>
			</section>

			<section class="umcp-card" aria-labelledby="umcp-steps-heading">
				<h2 id="umcp-steps-heading"><?php echo esc_html__( '3-Step Connection Guide', 'universal-mcp' ); ?></h2>
				<ol class="umcp-steps">
					<li>
						<strong><?php echo esc_html__( 'Create a WordPress Application Password:', 'universal-mcp' ); ?></strong>
						<?php echo esc_html__( 'Open your WordPress user profile and generate a dedicated Application Password (for example, named "Universal MCP"). You can revoke it at any time.', 'universal-mcp' ); ?>
						<br>
						<a href="<?php echo esc_url( $profile_url ); ?>">
							<?php echo esc_html__( 'Open Application Passwords in Your Profile', 'universal-mcp' ); ?> &rarr;
						</a>
					</li>
					<li>
						<strong><?php echo esc_html__( 'Link Your Site in Universal MCP:', 'universal-mcp' ); ?></strong>
						<?php echo esc_html__( 'Sign in to Universal MCP (100% free), select WordPress, and enter your site URL, username, and Application Password with read-only defaults and per-person permissions.', 'universal-mcp' ); ?>
						<br>
						<a href="<?php echo esc_url( UMCP_CONNECT_URL ); ?>" target="_blank" rel="noopener noreferrer">
							<?php echo esc_html__( 'Open Universal MCP Connect Software', 'universal-mcp' ); ?> &rarr;
						</a>
					</li>
					<li>
						<strong><?php echo esc_html__( 'Add the Remote MCP Endpoint to Your AI Client:', 'universal-mcp' ); ?></strong>
						<?php echo esc_html__( 'Paste the MCP endpoint URL or JSON snippet below into ChatGPT, Claude, Gemini, Cursor, VS Code, or Windsurf.', 'universal-mcp' ); ?>
					</li>
				</ol>
			</section>
		</div>

		<section class="umcp-card umcp-card-full" aria-labelledby="umcp-config-heading">
			<h2 id="umcp-config-heading"><?php echo esc_html__( 'MCP Endpoint Configuration', 'universal-mcp' ); ?></h2>

			<form method="post" action="options.php" class="umcp-settings-form">
				<?php settings_fields( 'umcp_settings_group' ); ?>
				<fieldset class="umcp-radio-group">
					<legend class="screen-reader-text"><?php echo esc_html__( 'Preferred MCP Endpoint', 'universal-mcp' ); ?></legend>
					<label>
						<input type="radio" name="<?php echo esc_attr( UMCP_OPTION_ENDPOINT_MODE ); ?>" value="wordpress" <?php checked( 'wordpress', $endpoint_mode ); ?>>
						<span><?php echo esc_html__( 'WordPress Dedicated Endpoint', 'universal-mcp' ); ?> (<code><?php echo esc_html( UMCP_WORDPRESS_ENDPOINT ); ?></code>)</span>
					</label>
					<label>
						<input type="radio" name="<?php echo esc_attr( UMCP_OPTION_ENDPOINT_MODE ); ?>" value="hub" <?php checked( 'hub', $endpoint_mode ); ?>>
						<span><?php echo esc_html__( 'Unified Multi-App Hub Endpoint', 'universal-mcp' ); ?> (<code><?php echo esc_html( UMCP_HUB_ENDPOINT ); ?></code>)</span>
					</label>
				</fieldset>
				<?php submit_button( __( 'Save Endpoint Preference', 'universal-mcp' ), 'secondary', 'submit', false ); ?>
			</form>

			<div class="umcp-snippet-wrap">
				<div class="umcp-snippet-header">
					<span><?php echo esc_html__( 'Ready-to-Paste MCP JSON Snippet', 'universal-mcp' ); ?></span>
					<button type="button" class="button button-small" id="umcp-copy-btn" data-copy-target="umcp-config-code">
						<?php echo esc_html__( 'Copy Snippet', 'universal-mcp' ); ?>
					</button>
				</div>
				<pre class="umcp-code"><code id="umcp-config-code"><?php echo esc_html( $config_json ); ?></code></pre>
				<p id="umcp-copy-status" class="umcp-copy-status" role="status" aria-live="polite"></p>
			</div>

			<p class="description">
				<?php echo esc_html__( 'Privacy note: This WordPress plugin stores only your endpoint display preference locally and never sends data or telemetry to any third-party server.', 'universal-mcp' ); ?>
			</p>
		</section>
	</div>
	<?php
}
