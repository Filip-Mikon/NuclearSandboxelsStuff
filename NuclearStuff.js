runAfterLoad(function() {
    // 1. Kategorija
    categoryColors.nuclear = "#e3d305";

    // 2. Elementi
    elements.boron_10 = {
        color: "#4d5d5d",
        behavior: behaviors.POWDER,
        category: "nuclear",
        state: "solid",
        density: 2340,
        reactions: {
            "neutron": { elem1: "boron_11", elem2: null, chance: 0.8 },
        }
    };

    elements.boron_11 = {
        color: "#6d7d7d",
        behavior: behaviors.POWDER,
        category: "nuclear",
        state: "solid",
        hidden: true,
    };

    elements.neutron = {
        color: "#ffffff",
        behavior: behaviors.GAS,
        category: "nuclear",
        state: "gas",
        density: 1,
        onStep: function(pixel) {
            let neighbors = [[-1,0],[1,0],[0,-1],[0,1]];
            for (let i = 0; i < neighbors.length; i++) {
                let dx = neighbors[i][0];
                let dy = neighbors[i][1];
                if (!isEmpty(pixel.x+dx, pixel.y+dy)) {
                    let neighbor = pixelMap[pixel.x+dx][pixel.y+dy];
                    if (Math.random() < 0.7 && neighbor.element !== "boron_10") {
                        swapPixels(pixel, neighbor);
                    }
                }
            }
        }
    };

    elements.gamma_particle = {
        color: "#ffff00",
        behavior: behaviors.GAS,
        category: "nuclear",
        state: "gas",
        maxLife: 100,
        tick: function(pixel) {
            pixel.life = pixel.life || 100;
            let neighbors = [[-1,0],[1,0],[0,-1],[0,1]];
            for (let i = 0; i < neighbors.length; i++) {
                let dx = neighbors[i][0];
                let dy = neighbors[i][1];
                if (!isEmpty(pixel.x+dx, pixel.y+dy)) {
                    let neighbor = pixelMap[pixel.x+dx][pixel.y+dy].element;
                    
                    // Sigurnosna provjera: ako element ne postoji, preskoči ga
                    if (neighbor === "lead" || neighbor === "iron") { pixel.life -= 20; }
                    else if (neighbor === "stone" || neighbor === "concrete") { pixel.life -= 10; }
                    else if (neighbor === "water") { pixel.life -= 3; }
                }
            }
            if (pixel.life <= 0) { deletePixel(pixel.x, pixel.y); }
            pixel.color = "rgba(255, 255, 0, " + (pixel.life / 100) + ")";
        }
    };

    elements.beta_particle = {
        color: "#00ffff",
        behavior: behaviors.GAS,
        category: "nuclear",
        state: "gas",
        density: 1,
        onStep: function(pixel) {
            if (Math.random() < 0.2) {
                 let neighbors = [[-1,0],[1,0],[0,-1],[0,1]];
                 let dir = neighbors[Math.floor(Math.random()*neighbors.length)];
                 if (!isEmpty(pixel.x+dir[0], pixel.y+dir[1])) {
                     let neighbor = pixelMap[pixel.x+dir[0]][pixel.y+dir[1]];
                     swapPixels(pixel, neighbor);
                 }
            }
        }
    };
});
