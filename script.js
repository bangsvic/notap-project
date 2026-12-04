// NOTAP - Reward System Prototype

let points = Number(localStorage.getItem("notapPoints")) || 0;

const CLAIM_INTERVAL = 6 * 60 * 60 * 1000;
const SPIN_INTERVAL = 24 * 60 * 60 * 1000;

let lastClaim = Number(localStorage.getItem("lastClaim")) || 0;
let lastSpin = Number(localStorage.getItem("lastSpin")) || 0;

const pointsDisplay = document.getElementById("points");
const claimButton = document.getElementById("claimButton");
const claimTimer = document.getElementById("claimTimer");
const spinButton = document.getElementById("spinButton");
const spinResult = document.getElementById("spinResult");

function updatePoints() {
    pointsDisplay.textContent = points.toLocaleString();
        localStorage.setItem("notapPoints", points);
        }

        function updateClaimTimer() {
            const remaining = CLAIM_INTERVAL - (Date.now() - lastClaim);

                if (remaining <= 0) {
                        claimButton.disabled = false;
                                claimTimer.textContent = "Your reward is ready!";
                                        return;
                                            }

                                                claimButton.disabled = true;

                                                    const hours = Math.floor(remaining / 3600000);
                                                        const minutes = Math.floor((remaining % 3600000) / 60000);
                                                            const seconds = Math.floor((remaining % 60000) / 1000);

                                                                claimTimer.textContent =
                                                                        `Next claim in ${hours}h ${minutes}m ${seconds}s`;
                                                                        }

                                                                        claimButton.addEventListener("click", function () {
                                                                            if (Date.now() - lastClaim < CLAIM_INTERVAL) return;

                                                                                points += 100;
                                                                                    lastClaim = Date.now();

                                                                                        localStorage.setItem("lastClaim", lastClaim);

                                                                                            updatePoints();
                                                                                                updateClaimTimer();
                                                                                                });

                                                                                                const rewards = [25, 50, 100, 250, 500];

                                                                                                function updateSpin() {
                                                                                                    const remaining = SPIN_INTERVAL - (Date.now() - lastSpin);

                                                                                                        if (remaining <= 0) {
                                                                                                                spinButton.disabled = false;
                                                                                                                        return;
                                                                                                                            }

                                                                                                                                spinButton.disabled = true;

                                                                                                                                    const hours = Math.floor(remaining / 3600000);
                                                                                                                                        const minutes = Math.floor((remaining % 3600000) / 60000);

                                                                                                                                            spinResult.textContent =
                                                                                                                                                    `Next free spin in ${hours}h ${minutes}m`;
                                                                                                                                                    }

                                                                                                                                                    spinButton.addEventListener("click", function () {
                                                                                                                                                        if (Date.now() - lastSpin < SPIN_INTERVAL) return;

                                                                                                                                                            const reward = rewards[
                                                                                                                                                                    Math.floor(Math.random() * rewards.length)
                                                                                                                                                                        ];

                                                                                                                                                                            points += reward;
                                                                                                                                                                                lastSpin = Date.now();

                                                                                                                                                                                    localStorage.setItem("lastSpin", lastSpin);

                                                                                                                                                                                        spinResult.textContent = `Congratulations! You won ${reward} points!`;

                                                                                                                                                                                            updatePoints();
                                                                                                                                                                                                updateSpin();
                                                                                                                                                                                                });

                                                                                                                                                                                                const referralButton = document.getElementById("referralButton");
                                                                                                                                                                                                const referralMessage = document.getElementById("referralMessage");

                                                                                                                                                                                                referralButton.addEventListener("click", async function () {
                                                                                                                                                                                                    const referralLink =
                                                                                                                                                                                                            window.location.origin + "?ref=NOTAP";

                                                                                                                                                                                                                try {
                                                                                                                                                                                                                        await navigator.clipboard.writeText(referralLink);
                                                                                                                                                                                                                                referralMessage.textContent = "Referral link copied!";
                                                                                                                                                                                                                                    } catch {
                                                                                                                                                                                                                                            referralMessage.textContent =
                                                                                                                                                                                                                                                        "Please copy this link: " + referralLink;
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                            updatePoints();
                                                                                                                                                                                                                                                            updateClaimTimer();
                                                                                                                                                                                                                                                            updateSpin();

                                                                                                                                                                                                                                                            setInterval(function () {
                                                                                                                                                                                                                                                                updateClaimTimer();
                                                                                                                                                                                                                                                                    updateSpin();
                                                                                                                                                                                                                                                                    }, 1000);