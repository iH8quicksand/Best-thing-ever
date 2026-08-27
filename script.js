const messageElement = document.querySelector("#message");

let hasStarted = false;
let currentStateIndex = -1;
let currentMessageIndex = -1;
let activeTimer = null;
let isTransitioning = false;

drawFirstMessage();
window.addEventListener("resize", handleResize);

function drawFirstMessage() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (width > 900 && height > 500) {
        messageElement.textContent = "Welcome to Shiloh's Magnum Opus, before viewing, please resize your window, it's a little too big";
    } else {
        messageElement.textContent = "Welcome to Shiloh's Magnum Opus, before viewing, please resize your window, it's a little too small";
    }
}

function handleResize() {
    if (!hasStarted) {
        hasStarted = true;
        isTransitioning = true;
        activeTimer = window.setTimeout(enterRandomState, 2000);
        return;
    }

    if (currentStateIndex === -1) {
        if (!isTransitioning) {
            enterRandomState();
        }
        return;
    }

    updateCurrentState();
}

function enterRandomState() {
    if (dialogueStates.length === 0) {
        messageElement.textContent = "There are no dialogue states yet.";
        return;
    }

    clearTimeout(activeTimer);

    const nextStateIndex = chooseNextStateIndex();

    if (nextStateIndex === -1) {
        currentStateIndex = -1;
        currentMessageIndex = -1;
        isTransitioning = false;
        messageElement.textContent = "Keep resizing...";
        return;
    }

    currentStateIndex = nextStateIndex;
    currentMessageIndex = -1;
    isTransitioning = false;

    console.debug(`Entering dialogue state ${currentStateIndex}`);

    const state = dialogueStates[currentStateIndex];
    if (state.intro) {
        isTransitioning = true;
        messageElement.textContent = state.intro.text;
        activeTimer = window.setTimeout(() => {
            isTransitioning = false;
            updateCurrentState();
        }, state.intro.holdMs);
        return;
    }

    updateCurrentState();
}

function chooseNextStateIndex() {
    const dimensions = getDimensions();
    const eligibleIndexes = dialogueStates
        .map((state, index) => ({ state, index }))
        .filter(({ state, index }) =>
            index !== currentStateIndex && matches(state.enterWhen, dimensions)
        )
        .map(({ index }) => index);

    if (eligibleIndexes.length === 0) {
        return -1;
    }

    return eligibleIndexes[Math.floor(Math.random() * eligibleIndexes.length)];
}

function updateCurrentState() {
    if (currentStateIndex < 0 || isTransitioning) {
        return;
    }

    const state = dialogueStates[currentStateIndex];
    const dimensions = getDimensions();
    const matchingExit = state.exits?.find(exit => matches(exit.when, dimensions));

    if (matchingExit) {
        exitCurrentState(matchingExit.text, matchingExit.holdMs);
        return;
    }

    const nextMessageIndex = state.messages.findIndex(option =>
        matches(option.when, dimensions)
    );

    if (nextMessageIndex === -1) {
        clearTimeout(activeTimer);
        currentMessageIndex = -1;
        messageElement.textContent = state.fallback ?? "Keep resizing...";
        return;
    }

    if (nextMessageIndex === currentMessageIndex) {
        return;
    }

    showMessage(state.messages[nextMessageIndex], nextMessageIndex);
}

function showMessage(message, messageIndex) {
    clearTimeout(activeTimer);
    currentMessageIndex = messageIndex;
    messageElement.textContent = message.text;

    console.debug(
        `Showing message ${messageIndex} from dialogue state ${currentStateIndex}`
    );

    if (!Number.isFinite(message.exitAfterMs)) {
        return;
    }

    const scheduledStateIndex = currentStateIndex;
    const scheduledMessageIndex = messageIndex;

    activeTimer = window.setTimeout(() => {
        const isStillCurrent =
            currentStateIndex === scheduledStateIndex &&
            currentMessageIndex === scheduledMessageIndex &&
            !isTransitioning;

        if (isStillCurrent) {
            exitCurrentState(message.exitText, message.holdMs);
        }
    }, message.exitAfterMs);
}

function exitCurrentState(exitText, holdMs = 0) {
    isTransitioning = true;
    clearTimeout(activeTimer);

    if (exitText) {
        messageElement.textContent = exitText;
    }

    activeTimer = window.setTimeout(enterRandomState, holdMs);
}

function getDimensions() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    return {
        width,
        height,
        aspect: height === 0 ? 0 : width / height
    };
}

function matches(condition = {}, { width, height, aspect }) {
    return (
        (condition.minWidth === undefined || width >= condition.minWidth) &&
        (condition.maxWidth === undefined || width <= condition.maxWidth) &&
        (condition.minHeight === undefined || height >= condition.minHeight) &&
        (condition.maxHeight === undefined || height <= condition.maxHeight) &&
        (condition.minAspect === undefined || aspect >= condition.minAspect) &&
        (condition.maxAspect === undefined || aspect <= condition.maxAspect)
    );
}
