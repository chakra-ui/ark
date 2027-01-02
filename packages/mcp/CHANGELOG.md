# @ark-ui/mcp

## [6.0.0-next.2] - 2027-01-02

## [6.0.0-next.1] - 2026-12-27

### Added

- The server now reads the v6 docs and starts without a network connection. Set `ARK_UI_MCP_API_URL` to use another docs
  deployment.
- The tools now accept `web` as a framework, so assistants can list, read and look up props for `@ark-ui/web` custom
  elements.

## [1.3.0] - 2026-08-01

### Added

- Added `search_docs` and `get_docs` so you can find Ark UI documentation by keyword and pull the full page markdown
  when you need it.

## [1.2.1] - 2026-03-26

### Fixed

- Fixed MCP server startup error in Google Antigravity and other MCP clients by using `console.error` instead of
  `console.info` for startup messages, preventing stdout pollution of the MCP protocol.

## [1.2.0] - 2025-09-04

### Added

- Added `get_component_props` tool to retrieve component props/properties for specific Ark UI components

## [1.1.2] - 2025-09-03

### Fixed

Add missing node shebang to the `stdio` script.

## [1.1.1] - 2025-09-01

### Fixed

Don't ship the `src` directory to the package.

## [1.1.0] - 2025-09-01

### Added

- Initial release of the official MCP server for Ark UI
