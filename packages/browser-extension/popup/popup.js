(() => {
  const SEARCH_BASE = "https://universalmcp.app/";
  const CONNECT_URL = "https://app.universalmcp.app/connect";
  const DIRECTORY_URL = "https://universalmcp.app/directory";
  const MCP_ENDPOINT = "https://api.universalmcp.app/mcp";

  function openExternal(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("search-form");
    const searchInput = document.getElementById("search-input");
    const btnConnect = document.getElementById("btn-connect");
    const btnDirectory = document.getElementById("btn-directory");
    const btnCopy = document.getElementById("btn-copy");
    const copyStatus = document.getElementById("copy-status");

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = searchInput.value.trim();
        const target = query
          ? `${SEARCH_BASE}?q=${encodeURIComponent(query)}`
          : DIRECTORY_URL;
        openExternal(target);
      });
    }

    if (btnConnect) {
      btnConnect.addEventListener("click", () => {
        openExternal(CONNECT_URL);
      });
    }

    if (btnDirectory) {
      btnDirectory.addEventListener("click", () => {
        openExternal(DIRECTORY_URL);
      });
    }

    if (btnCopy && copyStatus) {
      btnCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(MCP_ENDPOINT);
          copyStatus.textContent = "Copied endpoint URL to clipboard.";
          btnCopy.textContent = "Copied";
          window.setTimeout(() => {
            btnCopy.textContent = "Copy URL";
          }, 1800);
        } catch (_err) {
          copyStatus.textContent = "Select and copy the URL above.";
        }
      });
    }
  });
})();
