const button = document.getElementById("klik mij!");

const wormStyle = document.createElement("style");
wormStyle.textContent = `
	.worm {
		position: fixed;
		left: 0;
		top: 0;
		z-index: 9999;
		display: flex;
		align-items: center;
		pointer-events: none;
		animation: worm-crawl 9s linear forwards;
	}
	.worm-segment {
		width: 25px;
		height: 25px;
		margin-left: -3px;
		border-radius: 50%;
		background: #68b84a;
		border: 2px solid #347a2c;
		animation: worm-wiggle 0.3s ease-in-out infinite alternate;
	}
	.worm-segment:nth-child(even) { animation-delay: 0.15s; }
	.worm-head { position: relative; z-index: 1; background: #83d45b; }
	.worm-head::after {
		content: "••";
		position: absolute;
		top: 1px;
		left: 5px;
		color: #222;
		font: bold 12px sans-serif;
		letter-spacing: 3px;
	}
	@keyframes worm-crawl {
		0% { transform: translate(-120px, 20vh) rotate(0deg); }
		25% { transform: translate(25vw, 75vh) rotate(20deg); }
		50% { transform: translate(55vw, 15vh) rotate(-15deg); }
		75% { transform: translate(80vw, 70vh) rotate(15deg); }
		100% { transform: translate(calc(100vw + 120px), 30vh) rotate(0deg); }
	}
	@keyframes worm-wiggle {
		from { transform: translateY(-4px); }
		to { transform: translateY(4px); }
	}
`;
document.head.appendChild(wormStyle);

button.addEventListener("click", () => {
	button.textContent = "Je hebt geklikt!";

	const worm = document.createElement("div");
	worm.className = "worm";
	worm.setAttribute("aria-hidden", "true");
	for (let i = 0; i < 6; i++) {
		const segment = document.createElement("span");
		segment.className = `worm-segment${i === 0 ? " worm-head" : ""}`;
		worm.appendChild(segment);
	}
	document.body.appendChild(worm);
	worm.addEventListener("animationend", () => worm.remove());
});

document.body.appendChild(button);
