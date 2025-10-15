const Blueprint = (function () {

    const draw = (blueprint) => {
        const canvas = document.getElementById("canvas");
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!blueprint || !blueprint.points) return;

        ctx.beginPath();
        blueprint.points.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
    };

    return {
        draw
    };
})();
