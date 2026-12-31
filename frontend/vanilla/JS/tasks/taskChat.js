export function initializeTaskChat() {
    const teamChatPanel = document.getElementById("team-chat-panel");
    const chatBubbleButton = document.getElementById("chat-bubble-button");
    const closeChatFullscreenButton = document.getElementById("close-chat-fullscreen-button");

    function setChatFullscreen(open) {
        teamChatPanel.classList.toggle("fullscreen", open);
        chatBubbleButton.setAttribute("aria-expanded", String(open));
        chatBubbleButton.hidden = open;
    }

    chatBubbleButton.addEventListener("click", () => setChatFullscreen(true));
    closeChatFullscreenButton.addEventListener("click", () => setChatFullscreen(false));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && teamChatPanel.classList.contains("fullscreen")) {
            setChatFullscreen(false);
        }
    });
}