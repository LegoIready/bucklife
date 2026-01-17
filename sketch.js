const images = {};
let scene = 0;
let mooseX = 300;
let food = 0;
let cars = [];
let horses = [0,0,0];
const horseSpeeds = [1,2.5,5];
let agility = 0;

async function setup() {
    createCanvas(800, 600);
    imageNames = ["sky", "button", "logo", "stable", "moose", "food", "woods", "car", "track", "horse"];
    for (let i = 0; i < imageNames.length; ++i)
        images[imageNames[i]] = await loadImage("/assets/" + imageNames[i] + ".png");
}

function mouseClicked() {
    if (scene == 0) {
        if (mouseX >= 100 && mouseX <= 700 && mouseY >= 350 && mouseY <= 550)
            scene = 1;
    } else if (scene == 1) {
        scene = 2;
    } else if (scene == 2) {
        if (mouseX >= mooseX && mouseX <= mooseX + 200 && mouseY >= 300 && mouseY <= 450)
            ++food;
        else if (mouseX >= 550 && mouseX <= 650 && mouseY >= 500 && mouseY <= 575) {
            score = 25;
            scene = 3;
        } else if (mouseX >= 675 && mouseX <= 775 && mouseY >= 500 && mouseY <= 575) {
            mooseX = 0;
            scene = 4;
        }
    } else if (scene == 5 || scene == 6) {
        scene = 2;
    }
}

function scene0() {
    image(images["sky"], 0, 0, 800, 600);
    image(images["button"], 100, 350, 600, 200);
    let offset = Date.now() % 25
    image(images["logo"], 100 - offset, 50 - offset, 600 + 2 * offset, 200 + 2 * offset);
}

function scene1() {
    image(images["sky"], 0, 0, 800, 600);
    textSize(50);
    textAlign(CENTER);
    text("Raise your pet deer to be\nthe best racehorse the world\nhas ever seen!\nBlink and you'll miss it.", 400, 200);
}

function scene2() {
    image(images["stable"], 0, 0, 800, 600);
    image(images["food"], 25, 500, 100, 75);
    textSize(100);
    text(food, 150, 575);
    image(images["car"], 550, 500, 100, 75);
    image(images["horse"], 675, 500, 100, 75);
    let walk = Date.now() % 3 - 1;
    if (walk == -1 && mooseX >= 200)
        mooseX -= 100;
    else if (walk == 1 && mooseX <= 400)
        mooseX += 100;
    image(images["moose"], mooseX, 300);
    image(images["food"], mouseX, mouseY, 100, 75);
}

function scene3() {
    image(images["woods"], 0, 0, 800, 600);
    let mooseY = mouseY;
    if (mooseY < 175)
        mooseY = 175;
    if (mooseY > 475)
        mooseY = 475;
    image(images["moose"], 50, mooseY - 75);
    if (cars.length < 25 && Math.floor(Math.random() * 30) == 0)
        cars.push([800,Math.floor(Math.random() * 300 + 100),0]);
    for (let i = 0; i < cars.length; ++i) {
        if (cars[i][0] >= -150) {
            cars[i][0] -= 10;
            image(images["car"], cars[i][0], cars[i][1]);
            if (cars[i][2] == 0 && cars[i][0] >= -75 && cars[i][0] <= 100 && cars[i][1] >= mooseY - 75 - 150 && cars[i][1] <= mooseY + 50) {
                --score;
                cars[i][2] = 1;
            }
        }
    }
    text(score, 100, 100);
    if (score == 0)
        text("Shoot the moon!", 400, 100);
    if (cars.length == 25) {
        let sum = 0;
        for (let i = 0; i < cars.length; ++i) {
            if(cars[i][0] >= -150)
                ++sum;
        }
        if (sum == 0) {
            if (score != 0)
                agility += score;
            else
                agility += 50;
            cars = []
            scene = 2;
        }
    }
}

function scene4() {
    image(images["track"], 0, 0, 800, 600);
    for (let i = 0; i < horses.length; ++i) {
        image(images["horse"], horses[i], 75 * i + 250, 100, 75);
        horses[i] += horseSpeeds[i];
    }
    image(images["moose"], mooseX, 75*3+250, 100, 75);
    mooseX += (food + agility) / 10;
    if (horses[2] > 700 || mooseX > 700) {
        if (horses[2] > 700)
            scene = 5;
        else if(mooseX > 700)
            scene = 6;
        horses = [0,0,0];
        mooseX = 400;
    }
}

function scene5() {
    image(images["sky"], 0, 0, 800, 600);
    textSize(75);
    text("You lost the race!", 400, 200);
    text("Feed your deer or\npractice agility", 400, 350);
}

function scene6() {
    image(images["sky"], 0, 0);
    textSize(75);
    text("You won the race!", 400, 200);
    text("Keep on racing.", 400, 350);
}

function draw() {
    switch (scene) {
        case 0:
            scene0();
            break;
        case 1:
            scene1();
            break;
        case 2:
            scene2();
            break;
        case 3:
            scene3();
            break;
        case 4:
            scene4();
            break;
        case 5:
            scene5();
            break;
        case 6:
            scene6();
    }
}
