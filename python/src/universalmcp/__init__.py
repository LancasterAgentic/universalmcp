"""Official Python CLI & SDK for Universal MCP (https://universalmcp.app)."""

from .cli import DEFAULT_DIRECTORY_URL, DEFAULT_GATEWAY_URL, generate_config, search_software

__version__ = "1.0.0"
__all__ = ["DEFAULT_DIRECTORY_URL", "DEFAULT_GATEWAY_URL", "generate_config", "search_software", "__version__"]
