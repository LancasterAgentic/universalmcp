=== Universal MCP ===
Contributors: lancasteragentic
Tags: mcp, ai, chatgpt, claude, rest-api
Requires at least: 5.6
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Connect WordPress to ChatGPT, Claude, Gemini, and Cursor via native WordPress Application Passwords and Universal MCP.

== Description ==

Universal MCP helps site administrators prepare and connect their WordPress site to AI assistants that support the Model Context Protocol (MCP), including ChatGPT, Claude, Gemini, Cursor, VS Code, and Windsurf.

This lightweight plugin adds a **Tools -> Universal MCP** page inside wp-admin that:

* Verifies your site URL, WordPress REST API endpoint, HTTPS status, and native WordPress Application Passwords readiness locally.
* Links directly to your WordPress User Profile Application Passwords section so you can create or revoke scoped credentials at any time.
* Provides step-by-step instructions and copyable MCP JSON configuration snippets for both the dedicated WordPress endpoint (`https://api.universalmcp.app/mcp/wordpress`) and the unified Universal MCP hub (`https://api.universalmcp.app/mcp`).
* Runs with zero background tasks, zero custom database tables, zero external tracking, and zero outbound network requests from your WordPress server.

=== External Services ===

This plugin itself does **not** connect to any external service, load external assets, or transmit any data from your WordPress installation.

It provides documentation links and configuration snippets for the optional external **Universal MCP** hosted gateway operated by Lancaster Agentic LLC (`https://universalmcp.app`), which you may choose to connect to your WordPress site using a WordPress Application Password that you generate and control.

* Universal MCP WordPress Guide: https://universalmcp.app/mcp/wordpress
* Universal MCP Connect Portal: https://app.universalmcp.app/connect
* Terms of Service: https://universalmcp.app/terms
* Privacy Policy: https://universalmcp.app/privacy

== Installation ==

1. Upload the `universal-mcp` directory to `/wp-content/plugins/` or install the ZIP file via **Plugins -> Add New -> Upload Plugin**.
2. Activate **Universal MCP** in the WordPress Plugins menu.
3. Navigate to **Tools -> Universal MCP** to check site readiness and follow the 3-step connection guide.

== Frequently Asked Questions ==

= Does this plugin send any data from my WordPress site to external servers? =

No. The plugin performs only local checks inside wp-admin (`home_url()`, `rest_url()`, `is_ssl()`, and `wp_is_application_passwords_available()`) and stores only your preferred snippet endpoint selection in a single WordPress option (`umcp_endpoint_mode`), which is removed automatically on uninstall.

= How does authentication work when I connect WordPress to Universal MCP? =

Authentication uses native WordPress Application Passwords (built into WordPress 5.6+). You can revoke the Application Password at any time from your WordPress User Profile.

= Is Universal MCP free to use? =

Yes. Universal MCP is 100% free with read-only defaults and per-person permissions.

== Screenshots ==

1. Tools -> Universal MCP readiness checklist, 3-step WordPress Application Password setup guide, and copyable MCP configuration snippet.

== Changelog ==

= 1.0.0 =
* Initial release with Tools -> Universal MCP readiness checklist, Application Passwords guide, and copyable MCP endpoint configuration snippet.

== Upgrade Notice ==

= 1.0.0 =
Initial release of Universal MCP for WordPress.
