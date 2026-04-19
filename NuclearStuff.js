(function() {
    function initMod() {
        // Provjera jesu li osnovne stvari u igri spremne
        if (typeof elements === 'undefined' || typeof behaviors === 'undefined') {
            setTimeout(initMod, 50); // Ako nisu, probaj opet za 50ms
            return;
        }

        console.log("Nuklearni mod: Učitavanje elemenata...");

        // Definiranje elemenata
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
            hidden: false,
        };

        elements.neutron = {
            color: "#ffffff",
            behavior: behaviors.GAS,
            category: "nuclear",
            state: "gas",
            density: 1,
            onStep: function(pixel) {
                let neighbors = [[-1,0],[1,0],[0,-1],[0,1]];
                let dir = neighbors[Math.floor(Math.random()*neighbors.length)];
                if (!isEmpty(pixel.x+dir[0], pixel.y+dir[1])) {
                    let neighbor = pixelMap[pixel.x+dir[0]][pixel.y+dir[1]];
                    if (Math.random() < 0.7 && neighbor.element !== "boron_10") {
                        swapPixels(pixel, neighbor);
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
                pixel.life = (pixel.life === undefined) ? 100 : pixel.life;
                let neighbors = [[-1,0],[1,0],[0,-1],[0,1]];
                for (let i = 0; i < neighbors.length; i++) {
                    let nx = pixel.x + neighbors[i][0];
                    let ny = pixel.y + neighbors[i][1];
                    if (!isEmpty(nx, ny)) {
                        let neighbor = pixelMap[nx][ny].element;
                        if (["lead","iron","stone","concrete","water","steel"].includes(neighbor)) {
                            pixel.life -= 5;
                        }
                    }
                }
                if (pixel.life <= 0) { deletePixel(pixel.x, pixel.y); }
                pixel.color = "rgba(255, 255, 0, " + (pixel.life / 100) + ")";
            }
        };

        // Dodavanje kategorije ako postoji sustav boja
        if (typeof categoryColors !== 'undefined') {
            categoryColors.nuclear = "#e3d305";
        }
        
        console.log("Nuklearni mod: Uspješno učitano!");
    }

    initMod();
})();
