var balloon, balloonImage1, balloonImage2;
var database;
var height;

function preload() {
  bg = loadImage("Images/cityImage.png");
  balloonImage1 = loadAnimation("Images/HotAirBallon01.png");
  balloonImage2 = loadAnimation(
    "Images/HotAirBallon01.png",
    "Images/HotAirBallon01.png",
    "Images/HotAirBallon01.png",
    "Images/HotAirBallon02.png",
    "Images/HotAirBallon02.png",
    "Images/HotAirBallon02.png",
    "Images/HotAirBallon03.png",
    "Images/HotAirBallon03.png",
    "Images/HotAirBallon03.png"
  );
}

//Função para definir o ambiente inicial
function setup() {
  database = firebase.database();
  createCanvas(1500, 700);

  balloon = createSprite(250, 550, 250, 650);
  // Registrar duas animações com labels diferentes e selecionar a inicial
  balloon.addAnimation("normal", balloonImage1);
  balloon.addAnimation("flying", balloonImage2);
  balloon.changeAnimation("normal");
  balloon.scale = 0.5;

  var balloonHeight = database.ref("balloon/height");
  balloonHeight.on("value", readHeight, showError);
  textSize(20);
}

// função para exibir a interface do usuário
function draw() {
  background(bg);

  var moved = false;
  var speed = 6; // pixels por evento — ajustar se quiser mais rápido

  if (keyDown(LEFT_ARROW)) {
    updateHeight(-speed, 0);
    balloon.changeAnimation("flying");
    moved = true;
  } else if (keyDown(RIGHT_ARROW)) {
    updateHeight(speed, 0);
    balloon.changeAnimation("flying");
    moved = true;
  } else if (keyDown(UP_ARROW)) {
    updateHeight(0, -speed);
    balloon.changeAnimation("flying");
    moved = true;
  } else if (keyDown(DOWN_ARROW)) {
    updateHeight(0, speed);
    balloon.changeAnimation("flying");
    moved = true;
  }

  // Voltar para animação normal quando não estiver movendo
  if (!moved) {
    balloon.changeAnimation("normal");
  }

  drawSprites();
  fill(0);
  stroke("white");
  textSize(25);
  text("**Use as setas para mover o balão de ar quente!", 40, 40);
}

function updateHeight(x, y) {
  // Atualiza a posição localmente para resposta imediata
  balloon.x = balloon.x + x;
  balloon.y = balloon.y + y;

  // Escreve a posição atualizada no banco
  // Usar set/update para manter o nó 'balloon/height' com x e y
  database.ref("balloon/height").set({
    x: balloon.x,
    y: balloon.y,
  });
}

function readHeight(data) {
  height = data.val();
  console.log(height.x);
  balloon.x = height.x;
  balloon.y = height.y;
}

function showError() {
  console.log("Erro ao escrever no banco de dados");
}
