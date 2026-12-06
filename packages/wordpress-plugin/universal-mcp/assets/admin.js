(function () {
	'use strict';

	document.addEventListener('DOMContentLoaded', function () {
		var button = document.getElementById('umcp-copy-btn');
		var status = document.getElementById('umcp-copy-status');
		if (!button || !status) {
			return;
		}

		button.addEventListener('click', function () {
			var targetId = button.getAttribute('data-copy-target');
			var codeEl = targetId ? document.getElementById(targetId) : null;
			if (!codeEl) {
				return;
			}
			var text = codeEl.textContent || '';
			if (navigator.clipboard && navigator.clipboard.writeText) {
				navigator.clipboard.writeText(text).then(function () {
					status.textContent = 'Copied MCP configuration snippet to clipboard.';
				}).catch(function () {
					status.textContent = 'Select and copy the JSON snippet above.';
				});
			} else {
				status.textContent = 'Select and copy the JSON snippet above.';
			}
		});
	});
})();
