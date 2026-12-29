
function Player() {
    //创建玩家
    var player;
    //移动速度
    var speed2 = 40;
    var speed = speed2*1.2;
    //玩家的坐标
    // var playerX = 88;
    var playerX = 128;
    var playerY= 60;
    //图片的宽高（初始值）
    var playerW = 100;
    var playerH = 100;

    //向下移动的动画图片
    var playerDown = [];
    //向上移动的动画图片
    var playerUp = [];
    //向左移动的动画图片
    var playerLeft = [];
    //向右移动的位置
    var playerRight = [];
    
   
// 【序列图】人物角色-四个方向-序列单图 ————————————
// n01-随机问号；c1-红色。
    this.n01c1 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png',];
        playerUp = ['../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png',];
        playerRight = ['../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png',];
        playerDown = ['../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png','../../ui/player/n01_c1.png',];
    }
    this.n01c2 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png',];
        playerUp = ['../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png',];
        playerRight = ['../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png',];
        playerDown = ['../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png','../../ui/player/n01_c2.png',];
    }
    this.n01c3 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png',];
        playerUp = ['../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png',];
        playerRight = ['../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png',];
        playerDown = ['../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png','../../ui/player/n01_c3.png',];
    }
    this.n01c4 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png',];
        playerUp = ['../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png',];
        playerRight = ['../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png',];
        playerDown = ['../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png','../../ui/player/n01_c4.png',];
    }
    this.n01c5 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png',];
        playerUp = ['../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png',];
        playerRight = ['../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png',];
        playerDown = ['../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png','../../ui/player/n01_c5.png',];
    }
    this.n01c6 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png',];
        playerUp = ['../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png',];
        playerRight = ['../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png',];
        playerDown = ['../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png','../../ui/player/n01_c6.png',];
    }
    this.n01c7 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png',];
        playerUp = ['../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png',];
        playerRight = ['../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png',];
        playerDown = ['../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png','../../ui/player/n01_c7.png',];
    }
    this.n01c8 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png',];
        playerUp = ['../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png',];
        playerRight = ['../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png',];
        playerDown = ['../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png','../../ui/player/n01_c8.png',];
    }

// n02-毛毛（序列图）
    this.n02c1 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c1_left1.png','../../ui/player/n02_c1_left2.png','../../ui/player/n02_c1_left3.png','../../ui/player/n02_c1_left4.png','../../ui/player/n02_c1_left5.png','../../ui/player/n02_c1_left6.png',];
        playerUp = ['../../ui/player/n02_c1_up1.png','../../ui/player/n02_c1_up2.png','../../ui/player/n02_c1_up3.png','../../ui/player/n02_c1_up4.png','../../ui/player/n02_c1_up5.png','../../ui/player/n02_c1_up6.png',];
        playerRight = ['../../ui/player/n02_c1_right1.png','../../ui/player/n02_c1_right2.png','../../ui/player/n02_c1_right3.png','../../ui/player/n02_c1_right4.png','../../ui/player/n02_c1_right5.png','../../ui/player/n02_c1_right6.png',];
        playerDown = ['../../ui/player/n02_c1_down1.png','../../ui/player/n02_c1_down2.png','../../ui/player/n02_c1_down3.png','../../ui/player/n02_c1_down4.png','../../ui/player/n02_c1_down5.png','../../ui/player/n02_c1_down6.png',];
    }
    this.n02c2 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c2_left1.png','../../ui/player/n02_c2_left2.png','../../ui/player/n02_c2_left3.png','../../ui/player/n02_c2_left4.png','../../ui/player/n02_c2_left5.png','../../ui/player/n02_c2_left6.png',];
        playerUp = ['../../ui/player/n02_c2_up1.png','../../ui/player/n02_c2_up2.png','../../ui/player/n02_c2_up3.png','../../ui/player/n02_c2_up4.png','../../ui/player/n02_c2_up5.png','../../ui/player/n02_c2_up6.png',];
        playerRight = ['../../ui/player/n02_c2_right1.png','../../ui/player/n02_c2_right2.png','../../ui/player/n02_c2_right3.png','../../ui/player/n02_c2_right4.png','../../ui/player/n02_c2_right5.png','../../ui/player/n02_c2_right6.png',];
        playerDown = ['../../ui/player/n02_c2_down1.png','../../ui/player/n02_c2_down2.png','../../ui/player/n02_c2_down3.png','../../ui/player/n02_c2_down4.png','../../ui/player/n02_c2_down5.png','../../ui/player/n02_c2_down6.png',];
    }
    this.n02c3 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c3_left1.png','../../ui/player/n02_c3_left2.png','../../ui/player/n02_c3_left3.png','../../ui/player/n02_c3_left4.png','../../ui/player/n02_c3_left5.png','../../ui/player/n02_c3_left6.png',];
        playerUp = ['../../ui/player/n02_c3_up1.png','../../ui/player/n02_c3_up2.png','../../ui/player/n02_c3_up3.png','../../ui/player/n02_c3_up4.png','../../ui/player/n02_c3_up5.png','../../ui/player/n02_c3_up6.png',];
        playerRight = ['../../ui/player/n02_c3_right1.png','../../ui/player/n02_c3_right2.png','../../ui/player/n02_c3_right3.png','../../ui/player/n02_c3_right4.png','../../ui/player/n02_c3_right5.png','../../ui/player/n02_c3_right6.png',];
        playerDown = ['../../ui/player/n02_c3_down1.png','../../ui/player/n02_c3_down2.png','../../ui/player/n02_c3_down3.png','../../ui/player/n02_c3_down4.png','../../ui/player/n02_c3_down5.png','../../ui/player/n02_c3_down6.png',];
    }
    this.n02c4 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c4_left1.png','../../ui/player/n02_c4_left2.png','../../ui/player/n02_c4_left3.png','../../ui/player/n02_c4_left4.png','../../ui/player/n02_c4_left5.png','../../ui/player/n02_c4_left6.png',];
        playerUp = ['../../ui/player/n02_c4_up1.png','../../ui/player/n02_c4_up2.png','../../ui/player/n02_c4_up3.png','../../ui/player/n02_c4_up4.png','../../ui/player/n02_c4_up5.png','../../ui/player/n02_c4_up6.png',];
        playerRight = ['../../ui/player/n02_c4_right1.png','../../ui/player/n02_c4_right2.png','../../ui/player/n02_c4_right3.png','../../ui/player/n02_c4_right4.png','../../ui/player/n02_c4_right5.png','../../ui/player/n02_c4_right6.png',];
        playerDown = ['../../ui/player/n02_c4_down1.png','../../ui/player/n02_c4_down2.png','../../ui/player/n02_c4_down3.png','../../ui/player/n02_c4_down4.png','../../ui/player/n02_c4_down5.png','../../ui/player/n02_c4_down6.png',];
    }
    this.n02c5 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c5_left1.png','../../ui/player/n02_c5_left2.png','../../ui/player/n02_c5_left3.png','../../ui/player/n02_c5_left4.png','../../ui/player/n02_c5_left5.png','../../ui/player/n02_c5_left6.png',];
        playerUp = ['../../ui/player/n02_c5_up1.png','../../ui/player/n02_c5_up2.png','../../ui/player/n02_c5_up3.png','../../ui/player/n02_c5_up4.png','../../ui/player/n02_c5_up5.png','../../ui/player/n02_c5_up6.png',];
        playerRight = ['../../ui/player/n02_c5_right1.png','../../ui/player/n02_c5_right2.png','../../ui/player/n02_c5_right3.png','../../ui/player/n02_c5_right4.png','../../ui/player/n02_c5_right5.png','../../ui/player/n02_c5_right6.png',];
        playerDown = ['../../ui/player/n02_c5_down1.png','../../ui/player/n02_c5_down2.png','../../ui/player/n02_c5_down3.png','../../ui/player/n02_c5_down4.png','../../ui/player/n02_c5_down5.png','../../ui/player/n02_c5_down6.png',];
    }
    this.n02c6 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c6_left1.png','../../ui/player/n02_c6_left2.png','../../ui/player/n02_c6_left3.png','../../ui/player/n02_c6_left4.png','../../ui/player/n02_c6_left5.png','../../ui/player/n02_c6_left6.png',];
        playerUp = ['../../ui/player/n02_c6_up1.png','../../ui/player/n02_c6_up2.png','../../ui/player/n02_c6_up3.png','../../ui/player/n02_c6_up4.png','../../ui/player/n02_c6_up5.png','../../ui/player/n02_c6_up6.png',];
        playerRight = ['../../ui/player/n02_c6_right1.png','../../ui/player/n02_c6_right2.png','../../ui/player/n02_c6_right3.png','../../ui/player/n02_c6_right4.png','../../ui/player/n02_c6_right5.png','../../ui/player/n02_c6_right6.png',];
        playerDown = ['../../ui/player/n02_c6_down1.png','../../ui/player/n02_c6_down2.png','../../ui/player/n02_c6_down3.png','../../ui/player/n02_c6_down4.png','../../ui/player/n02_c6_down5.png','../../ui/player/n02_c6_down6.png',];
    }
    this.n02c7 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c7_left1.png','../../ui/player/n02_c7_left2.png','../../ui/player/n02_c7_left3.png','../../ui/player/n02_c7_left4.png','../../ui/player/n02_c7_left5.png','../../ui/player/n02_c7_left6.png',];
        playerUp = ['../../ui/player/n02_c7_up1.png','../../ui/player/n02_c7_up2.png','../../ui/player/n02_c7_up3.png','../../ui/player/n02_c7_up4.png','../../ui/player/n02_c7_up5.png','../../ui/player/n02_c7_up6.png',];
        playerRight = ['../../ui/player/n02_c7_right1.png','../../ui/player/n02_c7_right2.png','../../ui/player/n02_c7_right3.png','../../ui/player/n02_c7_right4.png','../../ui/player/n02_c7_right5.png','../../ui/player/n02_c7_right6.png',];
        playerDown = ['../../ui/player/n02_c7_down1.png','../../ui/player/n02_c7_down2.png','../../ui/player/n02_c7_down3.png','../../ui/player/n02_c7_down4.png','../../ui/player/n02_c7_down5.png','../../ui/player/n02_c7_down6.png',];
    }
    this.n02c8 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n02_c8_left1.png','../../ui/player/n02_c8_left2.png','../../ui/player/n02_c8_left3.png','../../ui/player/n02_c8_left4.png','../../ui/player/n02_c8_left5.png','../../ui/player/n02_c8_left6.png',];
        playerUp = ['../../ui/player/n02_c8_up1.png','../../ui/player/n02_c8_up2.png','../../ui/player/n02_c8_up3.png','../../ui/player/n02_c8_up4.png','../../ui/player/n02_c8_up5.png','../../ui/player/n02_c8_up6.png',];
        playerRight = ['../../ui/player/n02_c8_right1.png','../../ui/player/n02_c8_right2.png','../../ui/player/n02_c8_right3.png','../../ui/player/n02_c8_right4.png','../../ui/player/n02_c8_right5.png','../../ui/player/n02_c8_right6.png',];
        playerDown = ['../../ui/player/n02_c8_down1.png','../../ui/player/n02_c8_down2.png','../../ui/player/n02_c8_down3.png','../../ui/player/n02_c8_down4.png','../../ui/player/n02_c8_down5.png','../../ui/player/n02_c8_down6.png',];
    }

// n03-阿莎（序列图）
    this.n03c1 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c1_left1.png','../../ui/player/n03_c1_left2.png','../../ui/player/n03_c1_left3.png','../../ui/player/n03_c1_left4.png','../../ui/player/n03_c1_left5.png','../../ui/player/n03_c1_left6.png',];
        playerUp = ['../../ui/player/n03_c1_up1.png','../../ui/player/n03_c1_up2.png','../../ui/player/n03_c1_up3.png','../../ui/player/n03_c1_up4.png','../../ui/player/n03_c1_up5.png','../../ui/player/n03_c1_up6.png',];
        playerRight = ['../../ui/player/n03_c1_right1.png','../../ui/player/n03_c1_right2.png','../../ui/player/n03_c1_right3.png','../../ui/player/n03_c1_right4.png','../../ui/player/n03_c1_right5.png','../../ui/player/n03_c1_right6.png',];
        playerDown = ['../../ui/player/n03_c1_down1.png','../../ui/player/n03_c1_down2.png','../../ui/player/n03_c1_down3.png','../../ui/player/n03_c1_down4.png','../../ui/player/n03_c1_down5.png','../../ui/player/n03_c1_down6.png',];
    }
    this.n03c2 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c2_left1.png','../../ui/player/n03_c2_left2.png','../../ui/player/n03_c2_left3.png','../../ui/player/n03_c2_left4.png','../../ui/player/n03_c2_left5.png','../../ui/player/n03_c2_left6.png',];
        playerUp = ['../../ui/player/n03_c2_up1.png','../../ui/player/n03_c2_up2.png','../../ui/player/n03_c2_up3.png','../../ui/player/n03_c2_up4.png','../../ui/player/n03_c2_up5.png','../../ui/player/n03_c2_up6.png',];
        playerRight = ['../../ui/player/n03_c2_right1.png','../../ui/player/n03_c2_right2.png','../../ui/player/n03_c2_right3.png','../../ui/player/n03_c2_right4.png','../../ui/player/n03_c2_right5.png','../../ui/player/n03_c2_right6.png',];
        playerDown = ['../../ui/player/n03_c2_down1.png','../../ui/player/n03_c2_down2.png','../../ui/player/n03_c2_down3.png','../../ui/player/n03_c2_down4.png','../../ui/player/n03_c2_down5.png','../../ui/player/n03_c2_down6.png',];
    }
    this.n03c3 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c3_left1.png','../../ui/player/n03_c3_left2.png','../../ui/player/n03_c3_left3.png','../../ui/player/n03_c3_left4.png','../../ui/player/n03_c3_left5.png','../../ui/player/n03_c3_left6.png',];
        playerUp = ['../../ui/player/n03_c3_up1.png','../../ui/player/n03_c3_up2.png','../../ui/player/n03_c3_up3.png','../../ui/player/n03_c3_up4.png','../../ui/player/n03_c3_up5.png','../../ui/player/n03_c3_up6.png',];
        playerRight = ['../../ui/player/n03_c3_right1.png','../../ui/player/n03_c3_right2.png','../../ui/player/n03_c3_right3.png','../../ui/player/n03_c3_right4.png','../../ui/player/n03_c3_right5.png','../../ui/player/n03_c3_right6.png',];
        playerDown = ['../../ui/player/n03_c3_down1.png','../../ui/player/n03_c3_down2.png','../../ui/player/n03_c3_down3.png','../../ui/player/n03_c3_down4.png','../../ui/player/n03_c3_down5.png','../../ui/player/n03_c3_down6.png',];
    }
    this.n03c4 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c4_left1.png','../../ui/player/n03_c4_left2.png','../../ui/player/n03_c4_left3.png','../../ui/player/n03_c4_left4.png','../../ui/player/n03_c4_left5.png','../../ui/player/n03_c4_left6.png',];
        playerUp = ['../../ui/player/n03_c4_up1.png','../../ui/player/n03_c4_up2.png','../../ui/player/n03_c4_up3.png','../../ui/player/n03_c4_up4.png','../../ui/player/n03_c4_up5.png','../../ui/player/n03_c4_up6.png',];
        playerRight = ['../../ui/player/n03_c4_right1.png','../../ui/player/n03_c4_right2.png','../../ui/player/n03_c4_right3.png','../../ui/player/n03_c4_right4.png','../../ui/player/n03_c4_right5.png','../../ui/player/n03_c4_right6.png',];
        playerDown = ['../../ui/player/n03_c4_down1.png','../../ui/player/n03_c4_down2.png','../../ui/player/n03_c4_down3.png','../../ui/player/n03_c4_down4.png','../../ui/player/n03_c4_down5.png','../../ui/player/n03_c4_down6.png',];
    }
    this.n03c5 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c5_left1.png','../../ui/player/n03_c5_left2.png','../../ui/player/n03_c5_left3.png','../../ui/player/n03_c5_left4.png','../../ui/player/n03_c5_left5.png','../../ui/player/n03_c5_left6.png',];
        playerUp = ['../../ui/player/n03_c5_up1.png','../../ui/player/n03_c5_up2.png','../../ui/player/n03_c5_up3.png','../../ui/player/n03_c5_up4.png','../../ui/player/n03_c5_up5.png','../../ui/player/n03_c5_up6.png',];
        playerRight = ['../../ui/player/n03_c5_right1.png','../../ui/player/n03_c5_right2.png','../../ui/player/n03_c5_right3.png','../../ui/player/n03_c5_right4.png','../../ui/player/n03_c5_right5.png','../../ui/player/n03_c5_right6.png',];
        playerDown = ['../../ui/player/n03_c5_down1.png','../../ui/player/n03_c5_down2.png','../../ui/player/n03_c5_down3.png','../../ui/player/n03_c5_down4.png','../../ui/player/n03_c5_down5.png','../../ui/player/n03_c5_down6.png',];
    }
    this.n03c6 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c6_left1.png','../../ui/player/n03_c6_left2.png','../../ui/player/n03_c6_left3.png','../../ui/player/n03_c6_left4.png','../../ui/player/n03_c6_left5.png','../../ui/player/n03_c6_left6.png',];
        playerUp = ['../../ui/player/n03_c6_up1.png','../../ui/player/n03_c6_up2.png','../../ui/player/n03_c6_up3.png','../../ui/player/n03_c6_up4.png','../../ui/player/n03_c6_up5.png','../../ui/player/n03_c6_up6.png',];
        playerRight = ['../../ui/player/n03_c6_right1.png','../../ui/player/n03_c6_right2.png','../../ui/player/n03_c6_right3.png','../../ui/player/n03_c6_right4.png','../../ui/player/n03_c6_right5.png','../../ui/player/n03_c6_right6.png',];
        playerDown = ['../../ui/player/n03_c6_down1.png','../../ui/player/n03_c6_down2.png','../../ui/player/n03_c6_down3.png','../../ui/player/n03_c6_down4.png','../../ui/player/n03_c6_down5.png','../../ui/player/n03_c6_down6.png',];
    }
    this.n03c7 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c7_left1.png','../../ui/player/n03_c7_left2.png','../../ui/player/n03_c7_left3.png','../../ui/player/n03_c7_left4.png','../../ui/player/n03_c7_left5.png','../../ui/player/n03_c7_left6.png',];
        playerUp = ['../../ui/player/n03_c7_up1.png','../../ui/player/n03_c7_up2.png','../../ui/player/n03_c7_up3.png','../../ui/player/n03_c7_up4.png','../../ui/player/n03_c7_up5.png','../../ui/player/n03_c7_up6.png',];
        playerRight = ['../../ui/player/n03_c7_right1.png','../../ui/player/n03_c7_right2.png','../../ui/player/n03_c7_right3.png','../../ui/player/n03_c7_right4.png','../../ui/player/n03_c7_right5.png','../../ui/player/n03_c7_right6.png',];
        playerDown = ['../../ui/player/n03_c7_down1.png','../../ui/player/n03_c7_down2.png','../../ui/player/n03_c7_down3.png','../../ui/player/n03_c7_down4.png','../../ui/player/n03_c7_down5.png','../../ui/player/n03_c7_down6.png',];
    }
    this.n03c8 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n03_c8_left1.png','../../ui/player/n03_c8_left2.png','../../ui/player/n03_c8_left3.png','../../ui/player/n03_c8_left4.png','../../ui/player/n03_c8_left5.png','../../ui/player/n03_c8_left6.png',];
        playerUp = ['../../ui/player/n03_c8_up1.png','../../ui/player/n03_c8_up2.png','../../ui/player/n03_c8_up3.png','../../ui/player/n03_c8_up4.png','../../ui/player/n03_c8_up5.png','../../ui/player/n03_c8_up6.png',];
        playerRight = ['../../ui/player/n03_c8_right1.png','../../ui/player/n03_c8_right2.png','../../ui/player/n03_c8_right3.png','../../ui/player/n03_c8_right4.png','../../ui/player/n03_c8_right5.png','../../ui/player/n03_c8_right6.png',];
        playerDown = ['../../ui/player/n03_c8_down1.png','../../ui/player/n03_c8_down2.png','../../ui/player/n03_c8_down3.png','../../ui/player/n03_c8_down4.png','../../ui/player/n03_c8_down5.png','../../ui/player/n03_c8_down6.png',];
    }

// n04-悟空（序列图）
    this.n04c1 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c1_left1.png','../../ui/player/n04_c1_left2.png','../../ui/player/n04_c1_left3.png','../../ui/player/n04_c1_left4.png','../../ui/player/n04_c1_left5.png','../../ui/player/n04_c1_left6.png',];
        playerUp = ['../../ui/player/n04_c1_up1.png','../../ui/player/n04_c1_up2.png','../../ui/player/n04_c1_up3.png','../../ui/player/n04_c1_up4.png','../../ui/player/n04_c1_up5.png','../../ui/player/n04_c1_up6.png',];
        playerRight = ['../../ui/player/n04_c1_right1.png','../../ui/player/n04_c1_right2.png','../../ui/player/n04_c1_right3.png','../../ui/player/n04_c1_right4.png','../../ui/player/n04_c1_right5.png','../../ui/player/n04_c1_right6.png',];
        playerDown = ['../../ui/player/n04_c1_down1.png','../../ui/player/n04_c1_down2.png','../../ui/player/n04_c1_down3.png','../../ui/player/n04_c1_down4.png','../../ui/player/n04_c1_down5.png','../../ui/player/n04_c1_down6.png',];
    }
    this.n04c2 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c2_left1.png','../../ui/player/n04_c2_left2.png','../../ui/player/n04_c2_left3.png','../../ui/player/n04_c2_left4.png','../../ui/player/n04_c2_left5.png','../../ui/player/n04_c2_left6.png',];
        playerUp = ['../../ui/player/n04_c2_up1.png','../../ui/player/n04_c2_up2.png','../../ui/player/n04_c2_up3.png','../../ui/player/n04_c2_up4.png','../../ui/player/n04_c2_up5.png','../../ui/player/n04_c2_up6.png',];
        playerRight = ['../../ui/player/n04_c2_right1.png','../../ui/player/n04_c2_right2.png','../../ui/player/n04_c2_right3.png','../../ui/player/n04_c2_right4.png','../../ui/player/n04_c2_right5.png','../../ui/player/n04_c2_right6.png',];
        playerDown = ['../../ui/player/n04_c2_down1.png','../../ui/player/n04_c2_down2.png','../../ui/player/n04_c2_down3.png','../../ui/player/n04_c2_down4.png','../../ui/player/n04_c2_down5.png','../../ui/player/n04_c2_down6.png',];
    }
    this.n04c3 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c3_left1.png','../../ui/player/n04_c3_left2.png','../../ui/player/n04_c3_left3.png','../../ui/player/n04_c3_left4.png','../../ui/player/n04_c3_left5.png','../../ui/player/n04_c3_left6.png',];
        playerUp = ['../../ui/player/n04_c3_up1.png','../../ui/player/n04_c3_up2.png','../../ui/player/n04_c3_up3.png','../../ui/player/n04_c3_up4.png','../../ui/player/n04_c3_up5.png','../../ui/player/n04_c3_up6.png',];
        playerRight = ['../../ui/player/n04_c3_right1.png','../../ui/player/n04_c3_right2.png','../../ui/player/n04_c3_right3.png','../../ui/player/n04_c3_right4.png','../../ui/player/n04_c3_right5.png','../../ui/player/n04_c3_right6.png',];
        playerDown = ['../../ui/player/n04_c3_down1.png','../../ui/player/n04_c3_down2.png','../../ui/player/n04_c3_down3.png','../../ui/player/n04_c3_down4.png','../../ui/player/n04_c3_down5.png','../../ui/player/n04_c3_down6.png',];
    }
    this.n04c4 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c4_left1.png','../../ui/player/n04_c4_left2.png','../../ui/player/n04_c4_left3.png','../../ui/player/n04_c4_left4.png','../../ui/player/n04_c4_left5.png','../../ui/player/n04_c4_left6.png',];
        playerUp = ['../../ui/player/n04_c4_up1.png','../../ui/player/n04_c4_up2.png','../../ui/player/n04_c4_up3.png','../../ui/player/n04_c4_up4.png','../../ui/player/n04_c4_up5.png','../../ui/player/n04_c4_up6.png',];
        playerRight = ['../../ui/player/n04_c4_right1.png','../../ui/player/n04_c4_right2.png','../../ui/player/n04_c4_right3.png','../../ui/player/n04_c4_right4.png','../../ui/player/n04_c4_right5.png','../../ui/player/n04_c4_right6.png',];
        playerDown = ['../../ui/player/n04_c4_down1.png','../../ui/player/n04_c4_down2.png','../../ui/player/n04_c4_down3.png','../../ui/player/n04_c4_down4.png','../../ui/player/n04_c4_down5.png','../../ui/player/n04_c4_down6.png',];
    }
    this.n04c5 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c5_left1.png','../../ui/player/n04_c5_left2.png','../../ui/player/n04_c5_left3.png','../../ui/player/n04_c5_left4.png','../../ui/player/n04_c5_left5.png','../../ui/player/n04_c5_left6.png',];
        playerUp = ['../../ui/player/n04_c5_up1.png','../../ui/player/n04_c5_up2.png','../../ui/player/n04_c5_up3.png','../../ui/player/n04_c5_up4.png','../../ui/player/n04_c5_up5.png','../../ui/player/n04_c5_up6.png',];
        playerRight = ['../../ui/player/n04_c5_right1.png','../../ui/player/n04_c5_right2.png','../../ui/player/n04_c5_right3.png','../../ui/player/n04_c5_right4.png','../../ui/player/n04_c5_right5.png','../../ui/player/n04_c5_right6.png',];
        playerDown = ['../../ui/player/n04_c5_down1.png','../../ui/player/n04_c5_down2.png','../../ui/player/n04_c5_down3.png','../../ui/player/n04_c5_down4.png','../../ui/player/n04_c5_down5.png','../../ui/player/n04_c5_down6.png',];
    }
    this.n04c6 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c6_left1.png','../../ui/player/n04_c6_left2.png','../../ui/player/n04_c6_left3.png','../../ui/player/n04_c6_left4.png','../../ui/player/n04_c6_left5.png','../../ui/player/n04_c6_left6.png',];
        playerUp = ['../../ui/player/n04_c6_up1.png','../../ui/player/n04_c6_up2.png','../../ui/player/n04_c6_up3.png','../../ui/player/n04_c6_up4.png','../../ui/player/n04_c6_up5.png','../../ui/player/n04_c6_up6.png',];
        playerRight = ['../../ui/player/n04_c6_right1.png','../../ui/player/n04_c6_right2.png','../../ui/player/n04_c6_right3.png','../../ui/player/n04_c6_right4.png','../../ui/player/n04_c6_right5.png','../../ui/player/n04_c6_right6.png',];
        playerDown = ['../../ui/player/n04_c6_down1.png','../../ui/player/n04_c6_down2.png','../../ui/player/n04_c6_down3.png','../../ui/player/n04_c6_down4.png','../../ui/player/n04_c6_down5.png','../../ui/player/n04_c6_down6.png',];
    }
    this.n04c7 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c7_left1.png','../../ui/player/n04_c7_left2.png','../../ui/player/n04_c7_left3.png','../../ui/player/n04_c7_left4.png','../../ui/player/n04_c7_left5.png','../../ui/player/n04_c7_left6.png',];
        playerUp = ['../../ui/player/n04_c7_up1.png','../../ui/player/n04_c7_up2.png','../../ui/player/n04_c7_up3.png','../../ui/player/n04_c7_up4.png','../../ui/player/n04_c7_up5.png','../../ui/player/n04_c7_up6.png',];
        playerRight = ['../../ui/player/n04_c7_right1.png','../../ui/player/n04_c7_right2.png','../../ui/player/n04_c7_right3.png','../../ui/player/n04_c7_right4.png','../../ui/player/n04_c7_right5.png','../../ui/player/n04_c7_right6.png',];
        playerDown = ['../../ui/player/n04_c7_down1.png','../../ui/player/n04_c7_down2.png','../../ui/player/n04_c7_down3.png','../../ui/player/n04_c7_down4.png','../../ui/player/n04_c7_down5.png','../../ui/player/n04_c7_down6.png',];
    }
    this.n04c8 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/n04_c8_left1.png','../../ui/player/n04_c8_left2.png','../../ui/player/n04_c8_left3.png','../../ui/player/n04_c8_left4.png','../../ui/player/n04_c8_left5.png','../../ui/player/n04_c8_left6.png',];
        playerUp = ['../../ui/player/n04_c8_up1.png','../../ui/player/n04_c8_up2.png','../../ui/player/n04_c8_up3.png','../../ui/player/n04_c8_up4.png','../../ui/player/n04_c8_up5.png','../../ui/player/n04_c8_up6.png',];
        playerRight = ['../../ui/player/n04_c8_right1.png','../../ui/player/n04_c8_right2.png','../../ui/player/n04_c8_right3.png','../../ui/player/n04_c8_right4.png','../../ui/player/n04_c8_right5.png','../../ui/player/n04_c8_right6.png',];
        playerDown = ['../../ui/player/n04_c8_down1.png','../../ui/player/n04_c8_down2.png','../../ui/player/n04_c8_down3.png','../../ui/player/n04_c8_down4.png','../../ui/player/n04_c8_down5.png','../../ui/player/n04_c8_down6.png',];
    }

// n05-泰坦（序列图）
    this.n05c1 = function () {
        // playerW=110;
        // playerH=100;
        playerLeft = ['../../ui/player/n05_c1_left1.png','../../ui/player/n05_c1_left2.png','../../ui/player/n05_c1_left3.png','../../ui/player/n05_c1_left4.png','../../ui/player/n05_c1_left5.png','../../ui/player/n05_c1_left6.png',];
        playerUp = ['../../ui/player/n05_c1_up1.png','../../ui/player/n05_c1_up2.png','../../ui/player/n05_c1_up3.png','../../ui/player/n05_c1_up4.png','../../ui/player/n05_c1_up5.png','../../ui/player/n05_c1_up6.png',];
        playerRight = ['../../ui/player/n05_c1_right1.png','../../ui/player/n05_c1_right2.png','../../ui/player/n05_c1_right3.png','../../ui/player/n05_c1_right4.png','../../ui/player/n05_c1_right5.png','../../ui/player/n05_c1_right6.png',];
        playerDown = ['../../ui/player/n05_c1_down1.png','../../ui/player/n05_c1_down2.png','../../ui/player/n05_c1_down3.png','../../ui/player/n05_c1_down4.png','../../ui/player/n05_c1_down5.png','../../ui/player/n05_c1_down6.png',];
    }
    this.n05c2 = function () {
        playerLeft = ['../../ui/player/n05_c2_left1.png','../../ui/player/n05_c2_left2.png','../../ui/player/n05_c2_left3.png','../../ui/player/n05_c2_left4.png','../../ui/player/n05_c2_left5.png','../../ui/player/n05_c2_left6.png',];
        playerUp = ['../../ui/player/n05_c2_up1.png','../../ui/player/n05_c2_up2.png','../../ui/player/n05_c2_up3.png','../../ui/player/n05_c2_up4.png','../../ui/player/n05_c2_up5.png','../../ui/player/n05_c2_up6.png',];
        playerRight = ['../../ui/player/n05_c2_right1.png','../../ui/player/n05_c2_right2.png','../../ui/player/n05_c2_right3.png','../../ui/player/n05_c2_right4.png','../../ui/player/n05_c2_right5.png','../../ui/player/n05_c2_right6.png',];
        playerDown = ['../../ui/player/n05_c2_down1.png','../../ui/player/n05_c2_down2.png','../../ui/player/n05_c2_down3.png','../../ui/player/n05_c2_down4.png','../../ui/player/n05_c2_down5.png','../../ui/player/n05_c2_down6.png',];
    }
    this.n05c3 = function () {
        playerLeft = ['../../ui/player/n05_c3_left1.png','../../ui/player/n05_c3_left2.png','../../ui/player/n05_c3_left3.png','../../ui/player/n05_c3_left4.png','../../ui/player/n05_c3_left5.png','../../ui/player/n05_c3_left6.png',];
        playerUp = ['../../ui/player/n05_c3_up1.png','../../ui/player/n05_c3_up2.png','../../ui/player/n05_c3_up3.png','../../ui/player/n05_c3_up4.png','../../ui/player/n05_c3_up5.png','../../ui/player/n05_c3_up6.png',];
        playerRight = ['../../ui/player/n05_c3_right1.png','../../ui/player/n05_c3_right2.png','../../ui/player/n05_c3_right3.png','../../ui/player/n05_c3_right4.png','../../ui/player/n05_c3_right5.png','../../ui/player/n05_c3_right6.png',];
        playerDown = ['../../ui/player/n05_c3_down1.png','../../ui/player/n05_c3_down2.png','../../ui/player/n05_c3_down3.png','../../ui/player/n05_c3_down4.png','../../ui/player/n05_c3_down5.png','../../ui/player/n05_c3_down6.png',];
    }
    this.n05c4 = function () {
        playerLeft = ['../../ui/player/n05_c4_left1.png','../../ui/player/n05_c4_left2.png','../../ui/player/n05_c4_left3.png','../../ui/player/n05_c4_left4.png','../../ui/player/n05_c4_left5.png','../../ui/player/n05_c4_left6.png',];
        playerUp = ['../../ui/player/n05_c4_up1.png','../../ui/player/n05_c4_up2.png','../../ui/player/n05_c4_up3.png','../../ui/player/n05_c4_up4.png','../../ui/player/n05_c4_up5.png','../../ui/player/n05_c4_up6.png',];
        playerRight = ['../../ui/player/n05_c4_right1.png','../../ui/player/n05_c4_right2.png','../../ui/player/n05_c4_right3.png','../../ui/player/n05_c4_right4.png','../../ui/player/n05_c4_right5.png','../../ui/player/n05_c4_right6.png',];
        playerDown = ['../../ui/player/n05_c4_down1.png','../../ui/player/n05_c4_down2.png','../../ui/player/n05_c4_down3.png','../../ui/player/n05_c4_down4.png','../../ui/player/n05_c4_down5.png','../../ui/player/n05_c4_down6.png',];
    }
    this.n05c5 = function () {
        playerLeft = ['../../ui/player/n05_c5_left1.png','../../ui/player/n05_c5_left2.png','../../ui/player/n05_c5_left3.png','../../ui/player/n05_c5_left4.png','../../ui/player/n05_c5_left5.png','../../ui/player/n05_c5_left6.png',];
        playerUp = ['../../ui/player/n05_c5_up1.png','../../ui/player/n05_c5_up2.png','../../ui/player/n05_c5_up3.png','../../ui/player/n05_c5_up4.png','../../ui/player/n05_c5_up5.png','../../ui/player/n05_c5_up6.png',];
        playerRight = ['../../ui/player/n05_c5_right1.png','../../ui/player/n05_c5_right2.png','../../ui/player/n05_c5_right3.png','../../ui/player/n05_c5_right4.png','../../ui/player/n05_c5_right5.png','../../ui/player/n05_c5_right6.png',];
        playerDown = ['../../ui/player/n05_c5_down1.png','../../ui/player/n05_c5_down2.png','../../ui/player/n05_c5_down3.png','../../ui/player/n05_c5_down4.png','../../ui/player/n05_c5_down5.png','../../ui/player/n05_c5_down6.png',];
    }
    this.n05c6 = function () {
        playerLeft = ['../../ui/player/n05_c6_left1.png','../../ui/player/n05_c6_left2.png','../../ui/player/n05_c6_left3.png','../../ui/player/n05_c6_left4.png','../../ui/player/n05_c6_left5.png','../../ui/player/n05_c6_left6.png',];
        playerUp = ['../../ui/player/n05_c6_up1.png','../../ui/player/n05_c6_up2.png','../../ui/player/n05_c6_up3.png','../../ui/player/n05_c6_up4.png','../../ui/player/n05_c6_up5.png','../../ui/player/n05_c6_up6.png',];
        playerRight = ['../../ui/player/n05_c6_right1.png','../../ui/player/n05_c6_right2.png','../../ui/player/n05_c6_right3.png','../../ui/player/n05_c6_right4.png','../../ui/player/n05_c6_right5.png','../../ui/player/n05_c6_right6.png',];
        playerDown = ['../../ui/player/n05_c6_down1.png','../../ui/player/n05_c6_down2.png','../../ui/player/n05_c6_down3.png','../../ui/player/n05_c6_down4.png','../../ui/player/n05_c6_down5.png','../../ui/player/n05_c6_down6.png',];
    }
    this.n05c7 = function () {
        playerLeft = ['../../ui/player/n05_c7_left1.png','../../ui/player/n05_c7_left2.png','../../ui/player/n05_c7_left3.png','../../ui/player/n05_c7_left4.png','../../ui/player/n05_c7_left5.png','../../ui/player/n05_c7_left6.png',];
        playerUp = ['../../ui/player/n05_c7_up1.png','../../ui/player/n05_c7_up2.png','../../ui/player/n05_c7_up3.png','../../ui/player/n05_c7_up4.png','../../ui/player/n05_c7_up5.png','../../ui/player/n05_c7_up6.png',];
        playerRight = ['../../ui/player/n05_c7_right1.png','../../ui/player/n05_c7_right2.png','../../ui/player/n05_c7_right3.png','../../ui/player/n05_c7_right4.png','../../ui/player/n05_c7_right5.png','../../ui/player/n05_c7_right6.png',];
        playerDown = ['../../ui/player/n05_c7_down1.png','../../ui/player/n05_c7_down2.png','../../ui/player/n05_c7_down3.png','../../ui/player/n05_c7_down4.png','../../ui/player/n05_c7_down5.png','../../ui/player/n05_c7_down6.png',];
    }
    this.n05c8 = function () {
        playerLeft = ['../../ui/player/n05_c8_left1.png','../../ui/player/n05_c8_left2.png','../../ui/player/n05_c8_left3.png','../../ui/player/n05_c8_left4.png','../../ui/player/n05_c8_left5.png','../../ui/player/n05_c8_left6.png',];
        playerUp = ['../../ui/player/n05_c8_up1.png','../../ui/player/n05_c8_up2.png','../../ui/player/n05_c8_up3.png','../../ui/player/n05_c8_up4.png','../../ui/player/n05_c8_up5.png','../../ui/player/n05_c8_up6.png',];
        playerRight = ['../../ui/player/n05_c8_right1.png','../../ui/player/n05_c8_right2.png','../../ui/player/n05_c8_right3.png','../../ui/player/n05_c8_right4.png','../../ui/player/n05_c8_right5.png','../../ui/player/n05_c8_right6.png',];
        playerDown = ['../../ui/player/n05_c8_down1.png','../../ui/player/n05_c8_down2.png','../../ui/player/n05_c8_down3.png','../../ui/player/n05_c8_down4.png','../../ui/player/n05_c8_down5.png','../../ui/player/n05_c8_down6.png',];
    }

// n06-小倩（序列图）
    this.n06c1 = function () {
        playerLeft = ['../../ui/player/n06_c1_left1.png','../../ui/player/n06_c1_left2.png','../../ui/player/n06_c1_left3.png','../../ui/player/n06_c1_left4.png','../../ui/player/n06_c1_left5.png','../../ui/player/n06_c1_left6.png',];
        playerUp = ['../../ui/player/n06_c1_up1.png','../../ui/player/n06_c1_up2.png','../../ui/player/n06_c1_up3.png','../../ui/player/n06_c1_up4.png','../../ui/player/n06_c1_up5.png','../../ui/player/n06_c1_up6.png',];
        playerRight = ['../../ui/player/n06_c1_right1.png','../../ui/player/n06_c1_right2.png','../../ui/player/n06_c1_right3.png','../../ui/player/n06_c1_right4.png','../../ui/player/n06_c1_right5.png','../../ui/player/n06_c1_right6.png',];
        playerDown = ['../../ui/player/n06_c1_down1.png','../../ui/player/n06_c1_down2.png','../../ui/player/n06_c1_down3.png','../../ui/player/n06_c1_down4.png','../../ui/player/n06_c1_down5.png','../../ui/player/n06_c1_down6.png',];
    }
    this.n06c2 = function () {
        playerLeft = ['../../ui/player/n06_c2_left1.png','../../ui/player/n06_c2_left2.png','../../ui/player/n06_c2_left3.png','../../ui/player/n06_c2_left4.png','../../ui/player/n06_c2_left5.png','../../ui/player/n06_c2_left6.png',];
        playerUp = ['../../ui/player/n06_c2_up1.png','../../ui/player/n06_c2_up2.png','../../ui/player/n06_c2_up3.png','../../ui/player/n06_c2_up4.png','../../ui/player/n06_c2_up5.png','../../ui/player/n06_c2_up6.png',];
        playerRight = ['../../ui/player/n06_c2_right1.png','../../ui/player/n06_c2_right2.png','../../ui/player/n06_c2_right3.png','../../ui/player/n06_c2_right4.png','../../ui/player/n06_c2_right5.png','../../ui/player/n06_c2_right6.png',];
        playerDown = ['../../ui/player/n06_c2_down1.png','../../ui/player/n06_c2_down2.png','../../ui/player/n06_c2_down3.png','../../ui/player/n06_c2_down4.png','../../ui/player/n06_c2_down5.png','../../ui/player/n06_c2_down6.png',];
    }
    this.n06c3 = function () {
        playerLeft = ['../../ui/player/n06_c3_left1.png','../../ui/player/n06_c3_left2.png','../../ui/player/n06_c3_left3.png','../../ui/player/n06_c3_left4.png','../../ui/player/n06_c3_left5.png','../../ui/player/n06_c3_left6.png',];
        playerUp = ['../../ui/player/n06_c3_up1.png','../../ui/player/n06_c3_up2.png','../../ui/player/n06_c3_up3.png','../../ui/player/n06_c3_up4.png','../../ui/player/n06_c3_up5.png','../../ui/player/n06_c3_up6.png',];
        playerRight = ['../../ui/player/n06_c3_right1.png','../../ui/player/n06_c3_right2.png','../../ui/player/n06_c3_right3.png','../../ui/player/n06_c3_right4.png','../../ui/player/n06_c3_right5.png','../../ui/player/n06_c3_right6.png',];
        playerDown = ['../../ui/player/n06_c3_down1.png','../../ui/player/n06_c3_down2.png','../../ui/player/n06_c3_down3.png','../../ui/player/n06_c3_down4.png','../../ui/player/n06_c3_down5.png','../../ui/player/n06_c3_down6.png',];
    }
    this.n06c4 = function () {
        playerLeft = ['../../ui/player/n06_c4_left1.png','../../ui/player/n06_c4_left2.png','../../ui/player/n06_c4_left3.png','../../ui/player/n06_c4_left4.png','../../ui/player/n06_c4_left5.png','../../ui/player/n06_c4_left6.png',];
        playerUp = ['../../ui/player/n06_c4_up1.png','../../ui/player/n06_c4_up2.png','../../ui/player/n06_c4_up3.png','../../ui/player/n06_c4_up4.png','../../ui/player/n06_c4_up5.png','../../ui/player/n06_c4_up6.png',];
        playerRight = ['../../ui/player/n06_c4_right1.png','../../ui/player/n06_c4_right2.png','../../ui/player/n06_c4_right3.png','../../ui/player/n06_c4_right4.png','../../ui/player/n06_c4_right5.png','../../ui/player/n06_c4_right6.png',];
        playerDown = ['../../ui/player/n06_c4_down1.png','../../ui/player/n06_c4_down2.png','../../ui/player/n06_c4_down3.png','../../ui/player/n06_c4_down4.png','../../ui/player/n06_c4_down5.png','../../ui/player/n06_c4_down6.png',];
    }
    this.n06c5 = function () {
        playerLeft = ['../../ui/player/n06_c5_left1.png','../../ui/player/n06_c5_left2.png','../../ui/player/n06_c5_left3.png','../../ui/player/n06_c5_left4.png','../../ui/player/n06_c5_left5.png','../../ui/player/n06_c5_left6.png',];
        playerUp = ['../../ui/player/n06_c5_up1.png','../../ui/player/n06_c5_up2.png','../../ui/player/n06_c5_up3.png','../../ui/player/n06_c5_up4.png','../../ui/player/n06_c5_up5.png','../../ui/player/n06_c5_up6.png',];
        playerRight = ['../../ui/player/n06_c5_right1.png','../../ui/player/n06_c5_right2.png','../../ui/player/n06_c5_right3.png','../../ui/player/n06_c5_right4.png','../../ui/player/n06_c5_right5.png','../../ui/player/n06_c5_right6.png',];
        playerDown = ['../../ui/player/n06_c5_down1.png','../../ui/player/n06_c5_down2.png','../../ui/player/n06_c5_down3.png','../../ui/player/n06_c5_down4.png','../../ui/player/n06_c5_down5.png','../../ui/player/n06_c5_down6.png',];
    }
    this.n06c6 = function () {
        playerLeft = ['../../ui/player/n06_c6_left1.png','../../ui/player/n06_c6_left2.png','../../ui/player/n06_c6_left3.png','../../ui/player/n06_c6_left4.png','../../ui/player/n06_c6_left5.png','../../ui/player/n06_c6_left6.png',];
        playerUp = ['../../ui/player/n06_c6_up1.png','../../ui/player/n06_c6_up2.png','../../ui/player/n06_c6_up3.png','../../ui/player/n06_c6_up4.png','../../ui/player/n06_c6_up5.png','../../ui/player/n06_c6_up6.png',];
        playerRight = ['../../ui/player/n06_c6_right1.png','../../ui/player/n06_c6_right2.png','../../ui/player/n06_c6_right3.png','../../ui/player/n06_c6_right4.png','../../ui/player/n06_c6_right5.png','../../ui/player/n06_c6_right6.png',];
        playerDown = ['../../ui/player/n06_c6_down1.png','../../ui/player/n06_c6_down2.png','../../ui/player/n06_c6_down3.png','../../ui/player/n06_c6_down4.png','../../ui/player/n06_c6_down5.png','../../ui/player/n06_c6_down6.png',];
    }
    this.n06c7 = function () {
        playerLeft = ['../../ui/player/n06_c7_left1.png','../../ui/player/n06_c7_left2.png','../../ui/player/n06_c7_left3.png','../../ui/player/n06_c7_left4.png','../../ui/player/n06_c7_left5.png','../../ui/player/n06_c7_left6.png',];
        playerUp = ['../../ui/player/n06_c7_up1.png','../../ui/player/n06_c7_up2.png','../../ui/player/n06_c7_up3.png','../../ui/player/n06_c7_up4.png','../../ui/player/n06_c7_up5.png','../../ui/player/n06_c7_up6.png',];
        playerRight = ['../../ui/player/n06_c7_right1.png','../../ui/player/n06_c7_right2.png','../../ui/player/n06_c7_right3.png','../../ui/player/n06_c7_right4.png','../../ui/player/n06_c7_right5.png','../../ui/player/n06_c7_right6.png',];
        playerDown = ['../../ui/player/n06_c7_down1.png','../../ui/player/n06_c7_down2.png','../../ui/player/n06_c7_down3.png','../../ui/player/n06_c7_down4.png','../../ui/player/n06_c7_down5.png','../../ui/player/n06_c7_down6.png',];
    }
    this.n06c8 = function () {
        playerLeft = ['../../ui/player/n06_c8_left1.png','../../ui/player/n06_c8_left2.png','../../ui/player/n06_c8_left3.png','../../ui/player/n06_c8_left4.png','../../ui/player/n06_c8_left5.png','../../ui/player/n06_c8_left6.png',];
        playerUp = ['../../ui/player/n06_c8_up1.png','../../ui/player/n06_c8_up2.png','../../ui/player/n06_c8_up3.png','../../ui/player/n06_c8_up4.png','../../ui/player/n06_c8_up5.png','../../ui/player/n06_c8_up6.png',];
        playerRight = ['../../ui/player/n06_c8_right1.png','../../ui/player/n06_c8_right2.png','../../ui/player/n06_c8_right3.png','../../ui/player/n06_c8_right4.png','../../ui/player/n06_c8_right5.png','../../ui/player/n06_c8_right6.png',];
        playerDown = ['../../ui/player/n06_c8_down1.png','../../ui/player/n06_c8_down2.png','../../ui/player/n06_c8_down3.png','../../ui/player/n06_c8_down4.png','../../ui/player/n06_c8_down5.png','../../ui/player/n06_c8_down6.png',];
    }

// n07-春丽（序列图）
    this.n07c1 = function () {
        playerLeft = ['../../ui/player/n07_c1_left1.png','../../ui/player/n07_c1_left2.png','../../ui/player/n07_c1_left3.png','../../ui/player/n07_c1_left4.png','../../ui/player/n07_c1_left5.png','../../ui/player/n07_c1_left6.png',];
        playerUp = ['../../ui/player/n07_c1_up1.png','../../ui/player/n07_c1_up2.png','../../ui/player/n07_c1_up3.png','../../ui/player/n07_c1_up4.png','../../ui/player/n07_c1_up5.png','../../ui/player/n07_c1_up6.png',];
        playerRight = ['../../ui/player/n07_c1_right1.png','../../ui/player/n07_c1_right2.png','../../ui/player/n07_c1_right3.png','../../ui/player/n07_c1_right4.png','../../ui/player/n07_c1_right5.png','../../ui/player/n07_c1_right6.png',];
        playerDown = ['../../ui/player/n07_c1_down1.png','../../ui/player/n07_c1_down2.png','../../ui/player/n07_c1_down3.png','../../ui/player/n07_c1_down4.png','../../ui/player/n07_c1_down5.png','../../ui/player/n07_c1_down6.png',];
    }
    this.n07c2 = function () {
        playerLeft = ['../../ui/player/n07_c2_left1.png','../../ui/player/n07_c2_left2.png','../../ui/player/n07_c2_left3.png','../../ui/player/n07_c2_left4.png','../../ui/player/n07_c2_left5.png','../../ui/player/n07_c2_left6.png',];
        playerUp = ['../../ui/player/n07_c2_up1.png','../../ui/player/n07_c2_up2.png','../../ui/player/n07_c2_up3.png','../../ui/player/n07_c2_up4.png','../../ui/player/n07_c2_up5.png','../../ui/player/n07_c2_up6.png',];
        playerRight = ['../../ui/player/n07_c2_right1.png','../../ui/player/n07_c2_right2.png','../../ui/player/n07_c2_right3.png','../../ui/player/n07_c2_right4.png','../../ui/player/n07_c2_right5.png','../../ui/player/n07_c2_right6.png',];
        playerDown = ['../../ui/player/n07_c2_down1.png','../../ui/player/n07_c2_down2.png','../../ui/player/n07_c2_down3.png','../../ui/player/n07_c2_down4.png','../../ui/player/n07_c2_down5.png','../../ui/player/n07_c2_down6.png',];
    }
    this.n07c3 = function () {
        playerLeft = ['../../ui/player/n07_c3_left1.png','../../ui/player/n07_c3_left2.png','../../ui/player/n07_c3_left3.png','../../ui/player/n07_c3_left4.png','../../ui/player/n07_c3_left5.png','../../ui/player/n07_c3_left6.png',];
        playerUp = ['../../ui/player/n07_c3_up1.png','../../ui/player/n07_c3_up2.png','../../ui/player/n07_c3_up3.png','../../ui/player/n07_c3_up4.png','../../ui/player/n07_c3_up5.png','../../ui/player/n07_c3_up6.png',];
        playerRight = ['../../ui/player/n07_c3_right1.png','../../ui/player/n07_c3_right2.png','../../ui/player/n07_c3_right3.png','../../ui/player/n07_c3_right4.png','../../ui/player/n07_c3_right5.png','../../ui/player/n07_c3_right6.png',];
        playerDown = ['../../ui/player/n07_c3_down1.png','../../ui/player/n07_c3_down2.png','../../ui/player/n07_c3_down3.png','../../ui/player/n07_c3_down4.png','../../ui/player/n07_c3_down5.png','../../ui/player/n07_c3_down6.png',];
    }
    this.n07c4 = function () {
        playerLeft = ['../../ui/player/n07_c4_left1.png','../../ui/player/n07_c4_left2.png','../../ui/player/n07_c4_left3.png','../../ui/player/n07_c4_left4.png','../../ui/player/n07_c4_left5.png','../../ui/player/n07_c4_left6.png',];
        playerUp = ['../../ui/player/n07_c4_up1.png','../../ui/player/n07_c4_up2.png','../../ui/player/n07_c4_up3.png','../../ui/player/n07_c4_up4.png','../../ui/player/n07_c4_up5.png','../../ui/player/n07_c4_up6.png',];
        playerRight = ['../../ui/player/n07_c4_right1.png','../../ui/player/n07_c4_right2.png','../../ui/player/n07_c4_right3.png','../../ui/player/n07_c4_right4.png','../../ui/player/n07_c4_right5.png','../../ui/player/n07_c4_right6.png',];
        playerDown = ['../../ui/player/n07_c4_down1.png','../../ui/player/n07_c4_down2.png','../../ui/player/n07_c4_down3.png','../../ui/player/n07_c4_down4.png','../../ui/player/n07_c4_down5.png','../../ui/player/n07_c4_down6.png',];
    }
    this.n07c5 = function () {
        playerLeft = ['../../ui/player/n07_c5_left1.png','../../ui/player/n07_c5_left2.png','../../ui/player/n07_c5_left3.png','../../ui/player/n07_c5_left4.png','../../ui/player/n07_c5_left5.png','../../ui/player/n07_c5_left6.png',];
        playerUp = ['../../ui/player/n07_c5_up1.png','../../ui/player/n07_c5_up2.png','../../ui/player/n07_c5_up3.png','../../ui/player/n07_c5_up4.png','../../ui/player/n07_c5_up5.png','../../ui/player/n07_c5_up6.png',];
        playerRight = ['../../ui/player/n07_c5_right1.png','../../ui/player/n07_c5_right2.png','../../ui/player/n07_c5_right3.png','../../ui/player/n07_c5_right4.png','../../ui/player/n07_c5_right5.png','../../ui/player/n07_c5_right6.png',];
        playerDown = ['../../ui/player/n07_c5_down1.png','../../ui/player/n07_c5_down2.png','../../ui/player/n07_c5_down3.png','../../ui/player/n07_c5_down4.png','../../ui/player/n07_c5_down5.png','../../ui/player/n07_c5_down6.png',];
    }
    this.n07c6 = function () {
        playerLeft = ['../../ui/player/n07_c6_left1.png','../../ui/player/n07_c6_left2.png','../../ui/player/n07_c6_left3.png','../../ui/player/n07_c6_left4.png','../../ui/player/n07_c6_left5.png','../../ui/player/n07_c6_left6.png',];
        playerUp = ['../../ui/player/n07_c6_up1.png','../../ui/player/n07_c6_up2.png','../../ui/player/n07_c6_up3.png','../../ui/player/n07_c6_up4.png','../../ui/player/n07_c6_up5.png','../../ui/player/n07_c6_up6.png',];
        playerRight = ['../../ui/player/n07_c6_right1.png','../../ui/player/n07_c6_right2.png','../../ui/player/n07_c6_right3.png','../../ui/player/n07_c6_right4.png','../../ui/player/n07_c6_right5.png','../../ui/player/n07_c6_right6.png',];
        playerDown = ['../../ui/player/n07_c6_down1.png','../../ui/player/n07_c6_down2.png','../../ui/player/n07_c6_down3.png','../../ui/player/n07_c6_down4.png','../../ui/player/n07_c6_down5.png','../../ui/player/n07_c6_down6.png',];
    }
    this.n07c7 = function () {
        playerLeft = ['../../ui/player/n07_c7_left1.png','../../ui/player/n07_c7_left2.png','../../ui/player/n07_c7_left3.png','../../ui/player/n07_c7_left4.png','../../ui/player/n07_c7_left5.png','../../ui/player/n07_c7_left6.png',];
        playerUp = ['../../ui/player/n07_c7_up1.png','../../ui/player/n07_c7_up2.png','../../ui/player/n07_c7_up3.png','../../ui/player/n07_c7_up4.png','../../ui/player/n07_c7_up5.png','../../ui/player/n07_c7_up6.png',];
        playerRight = ['../../ui/player/n07_c7_right1.png','../../ui/player/n07_c7_right2.png','../../ui/player/n07_c7_right3.png','../../ui/player/n07_c7_right4.png','../../ui/player/n07_c7_right5.png','../../ui/player/n07_c7_right6.png',];
        playerDown = ['../../ui/player/n07_c7_down1.png','../../ui/player/n07_c7_down2.png','../../ui/player/n07_c7_down3.png','../../ui/player/n07_c7_down4.png','../../ui/player/n07_c7_down5.png','../../ui/player/n07_c7_down6.png',];
    }
    this.n07c8 = function () {
        playerLeft = ['../../ui/player/n07_c8_left1.png','../../ui/player/n07_c8_left2.png','../../ui/player/n07_c8_left3.png','../../ui/player/n07_c8_left4.png','../../ui/player/n07_c8_left5.png','../../ui/player/n07_c8_left6.png',];
        playerUp = ['../../ui/player/n07_c8_up1.png','../../ui/player/n07_c8_up2.png','../../ui/player/n07_c8_up3.png','../../ui/player/n07_c8_up4.png','../../ui/player/n07_c8_up5.png','../../ui/player/n07_c8_up6.png',];
        playerRight = ['../../ui/player/n07_c8_right1.png','../../ui/player/n07_c8_right2.png','../../ui/player/n07_c8_right3.png','../../ui/player/n07_c8_right4.png','../../ui/player/n07_c8_right5.png','../../ui/player/n07_c8_right6.png',];
        playerDown = ['../../ui/player/n07_c8_down1.png','../../ui/player/n07_c8_down2.png','../../ui/player/n07_c8_down3.png','../../ui/player/n07_c8_down4.png','../../ui/player/n07_c8_down5.png','../../ui/player/n07_c8_down6.png',];
    }

// n08-波波丽（序列图）
    this.n08c1 = function () {
        playerLeft = ['../../ui/player/n08_c1_left1.png','../../ui/player/n08_c1_left2.png','../../ui/player/n08_c1_left3.png','../../ui/player/n08_c1_left4.png','../../ui/player/n08_c1_left5.png','../../ui/player/n08_c1_left6.png',];
        playerUp = ['../../ui/player/n08_c1_up1.png','../../ui/player/n08_c1_up2.png','../../ui/player/n08_c1_up3.png','../../ui/player/n08_c1_up4.png','../../ui/player/n08_c1_up5.png','../../ui/player/n08_c1_up6.png',];
        playerRight = ['../../ui/player/n08_c1_right1.png','../../ui/player/n08_c1_right2.png','../../ui/player/n08_c1_right3.png','../../ui/player/n08_c1_right4.png','../../ui/player/n08_c1_right5.png','../../ui/player/n08_c1_right6.png',];
        playerDown = ['../../ui/player/n08_c1_down1.png','../../ui/player/n08_c1_down2.png','../../ui/player/n08_c1_down3.png','../../ui/player/n08_c1_down4.png','../../ui/player/n08_c1_down5.png','../../ui/player/n08_c1_down6.png',];
    }
    this.n08c2 = function () {
        playerLeft = ['../../ui/player/n08_c2_left1.png','../../ui/player/n08_c2_left2.png','../../ui/player/n08_c2_left3.png','../../ui/player/n08_c2_left4.png','../../ui/player/n08_c2_left5.png','../../ui/player/n08_c2_left6.png',];
        playerUp = ['../../ui/player/n08_c2_up1.png','../../ui/player/n08_c2_up2.png','../../ui/player/n08_c2_up3.png','../../ui/player/n08_c2_up4.png','../../ui/player/n08_c2_up5.png','../../ui/player/n08_c2_up6.png',];
        playerRight = ['../../ui/player/n08_c2_right1.png','../../ui/player/n08_c2_right2.png','../../ui/player/n08_c2_right3.png','../../ui/player/n08_c2_right4.png','../../ui/player/n08_c2_right5.png','../../ui/player/n08_c2_right6.png',];
        playerDown = ['../../ui/player/n08_c2_down1.png','../../ui/player/n08_c2_down2.png','../../ui/player/n08_c2_down3.png','../../ui/player/n08_c2_down4.png','../../ui/player/n08_c2_down5.png','../../ui/player/n08_c2_down6.png',];
    }
    this.n08c3 = function () {
        playerLeft = ['../../ui/player/n08_c3_left1.png','../../ui/player/n08_c3_left2.png','../../ui/player/n08_c3_left3.png','../../ui/player/n08_c3_left4.png','../../ui/player/n08_c3_left5.png','../../ui/player/n08_c3_left6.png',];
        playerUp = ['../../ui/player/n08_c3_up1.png','../../ui/player/n08_c3_up2.png','../../ui/player/n08_c3_up3.png','../../ui/player/n08_c3_up4.png','../../ui/player/n08_c3_up5.png','../../ui/player/n08_c3_up6.png',];
        playerRight = ['../../ui/player/n08_c3_right1.png','../../ui/player/n08_c3_right2.png','../../ui/player/n08_c3_right3.png','../../ui/player/n08_c3_right4.png','../../ui/player/n08_c3_right5.png','../../ui/player/n08_c3_right6.png',];
        playerDown = ['../../ui/player/n08_c3_down1.png','../../ui/player/n08_c3_down2.png','../../ui/player/n08_c3_down3.png','../../ui/player/n08_c3_down4.png','../../ui/player/n08_c3_down5.png','../../ui/player/n08_c3_down6.png',];
    }
    this.n08c4 = function () {
        playerLeft = ['../../ui/player/n08_c4_left1.png','../../ui/player/n08_c4_left2.png','../../ui/player/n08_c4_left3.png','../../ui/player/n08_c4_left4.png','../../ui/player/n08_c4_left5.png','../../ui/player/n08_c4_left6.png',];
        playerUp = ['../../ui/player/n08_c4_up1.png','../../ui/player/n08_c4_up2.png','../../ui/player/n08_c4_up3.png','../../ui/player/n08_c4_up4.png','../../ui/player/n08_c4_up5.png','../../ui/player/n08_c4_up6.png',];
        playerRight = ['../../ui/player/n08_c4_right1.png','../../ui/player/n08_c4_right2.png','../../ui/player/n08_c4_right3.png','../../ui/player/n08_c4_right4.png','../../ui/player/n08_c4_right5.png','../../ui/player/n08_c4_right6.png',];
        playerDown = ['../../ui/player/n08_c4_down1.png','../../ui/player/n08_c4_down2.png','../../ui/player/n08_c4_down3.png','../../ui/player/n08_c4_down4.png','../../ui/player/n08_c4_down5.png','../../ui/player/n08_c4_down6.png',];
    }
    this.n08c5 = function () {
        playerLeft = ['../../ui/player/n08_c5_left1.png','../../ui/player/n08_c5_left2.png','../../ui/player/n08_c5_left3.png','../../ui/player/n08_c5_left4.png','../../ui/player/n08_c5_left5.png','../../ui/player/n08_c5_left6.png',];
        playerUp = ['../../ui/player/n08_c5_up1.png','../../ui/player/n08_c5_up2.png','../../ui/player/n08_c5_up3.png','../../ui/player/n08_c5_up4.png','../../ui/player/n08_c5_up5.png','../../ui/player/n08_c5_up6.png',];
        playerRight = ['../../ui/player/n08_c5_right1.png','../../ui/player/n08_c5_right2.png','../../ui/player/n08_c5_right3.png','../../ui/player/n08_c5_right4.png','../../ui/player/n08_c5_right5.png','../../ui/player/n08_c5_right6.png',];
        playerDown = ['../../ui/player/n08_c5_down1.png','../../ui/player/n08_c5_down2.png','../../ui/player/n08_c5_down3.png','../../ui/player/n08_c5_down4.png','../../ui/player/n08_c5_down5.png','../../ui/player/n08_c5_down6.png',];
    }
    this.n08c6 = function () {
        playerLeft = ['../../ui/player/n08_c6_left1.png','../../ui/player/n08_c6_left2.png','../../ui/player/n08_c6_left3.png','../../ui/player/n08_c6_left4.png','../../ui/player/n08_c6_left5.png','../../ui/player/n08_c6_left6.png',];
        playerUp = ['../../ui/player/n08_c6_up1.png','../../ui/player/n08_c6_up2.png','../../ui/player/n08_c6_up3.png','../../ui/player/n08_c6_up4.png','../../ui/player/n08_c6_up5.png','../../ui/player/n08_c6_up6.png',];
        playerRight = ['../../ui/player/n08_c6_right1.png','../../ui/player/n08_c6_right2.png','../../ui/player/n08_c6_right3.png','../../ui/player/n08_c6_right4.png','../../ui/player/n08_c6_right5.png','../../ui/player/n08_c6_right6.png',];
        playerDown = ['../../ui/player/n08_c6_down1.png','../../ui/player/n08_c6_down2.png','../../ui/player/n08_c6_down3.png','../../ui/player/n08_c6_down4.png','../../ui/player/n08_c6_down5.png','../../ui/player/n08_c6_down6.png',];
    }
    this.n08c7 = function () {
        playerLeft = ['../../ui/player/n08_c7_left1.png','../../ui/player/n08_c7_left2.png','../../ui/player/n08_c7_left3.png','../../ui/player/n08_c7_left4.png','../../ui/player/n08_c7_left5.png','../../ui/player/n08_c7_left6.png',];
        playerUp = ['../../ui/player/n08_c7_up1.png','../../ui/player/n08_c7_up2.png','../../ui/player/n08_c7_up3.png','../../ui/player/n08_c7_up4.png','../../ui/player/n08_c7_up5.png','../../ui/player/n08_c7_up6.png',];
        playerRight = ['../../ui/player/n08_c7_right1.png','../../ui/player/n08_c7_right2.png','../../ui/player/n08_c7_right3.png','../../ui/player/n08_c7_right4.png','../../ui/player/n08_c7_right5.png','../../ui/player/n08_c7_right6.png',];
        playerDown = ['../../ui/player/n08_c7_down1.png','../../ui/player/n08_c7_down2.png','../../ui/player/n08_c7_down3.png','../../ui/player/n08_c7_down4.png','../../ui/player/n08_c7_down5.png','../../ui/player/n08_c7_down6.png',];
    }
    this.n08c8 = function () {
        playerLeft = ['../../ui/player/n08_c8_left1.png','../../ui/player/n08_c8_left2.png','../../ui/player/n08_c8_left3.png','../../ui/player/n08_c8_left4.png','../../ui/player/n08_c8_left5.png','../../ui/player/n08_c8_left6.png',];
        playerUp = ['../../ui/player/n08_c8_up1.png','../../ui/player/n08_c8_up2.png','../../ui/player/n08_c8_up3.png','../../ui/player/n08_c8_up4.png','../../ui/player/n08_c8_up5.png','../../ui/player/n08_c8_up6.png',];
        playerRight = ['../../ui/player/n08_c8_right1.png','../../ui/player/n08_c8_right2.png','../../ui/player/n08_c8_right3.png','../../ui/player/n08_c8_right4.png','../../ui/player/n08_c8_right5.png','../../ui/player/n08_c8_right6.png',];
        playerDown = ['../../ui/player/n08_c8_down1.png','../../ui/player/n08_c8_down2.png','../../ui/player/n08_c8_down3.png','../../ui/player/n08_c8_down4.png','../../ui/player/n08_c8_down5.png','../../ui/player/n08_c8_down6.png',];
    }
    
// n09-火影（序列图）
    this.n09c1 = function () {
        playerLeft = ['../../ui/player/n09_c1_left1.png','../../ui/player/n09_c1_left2.png','../../ui/player/n09_c1_left3.png','../../ui/player/n09_c1_left4.png','../../ui/player/n09_c1_left5.png','../../ui/player/n09_c1_left6.png',];
        playerUp = ['../../ui/player/n09_c1_up1.png','../../ui/player/n09_c1_up2.png','../../ui/player/n09_c1_up3.png','../../ui/player/n09_c1_up4.png','../../ui/player/n09_c1_up5.png','../../ui/player/n09_c1_up6.png',];
        playerRight = ['../../ui/player/n09_c1_right1.png','../../ui/player/n09_c1_right2.png','../../ui/player/n09_c1_right3.png','../../ui/player/n09_c1_right4.png','../../ui/player/n09_c1_right5.png','../../ui/player/n09_c1_right6.png',];
        playerDown = ['../../ui/player/n09_c1_down1.png','../../ui/player/n09_c1_down2.png','../../ui/player/n09_c1_down3.png','../../ui/player/n09_c1_down4.png','../../ui/player/n09_c1_down5.png','../../ui/player/n09_c1_down6.png',];
    }
    this.n09c2 = function () {
        playerLeft = ['../../ui/player/n09_c2_left1.png','../../ui/player/n09_c2_left2.png','../../ui/player/n09_c2_left3.png','../../ui/player/n09_c2_left4.png','../../ui/player/n09_c2_left5.png','../../ui/player/n09_c2_left6.png',];
        playerUp = ['../../ui/player/n09_c2_up1.png','../../ui/player/n09_c2_up2.png','../../ui/player/n09_c2_up3.png','../../ui/player/n09_c2_up4.png','../../ui/player/n09_c2_up5.png','../../ui/player/n09_c2_up6.png',];
        playerRight = ['../../ui/player/n09_c2_right1.png','../../ui/player/n09_c2_right2.png','../../ui/player/n09_c2_right3.png','../../ui/player/n09_c2_right4.png','../../ui/player/n09_c2_right5.png','../../ui/player/n09_c2_right6.png',];
        playerDown = ['../../ui/player/n09_c2_down1.png','../../ui/player/n09_c2_down2.png','../../ui/player/n09_c2_down3.png','../../ui/player/n09_c2_down4.png','../../ui/player/n09_c2_down5.png','../../ui/player/n09_c2_down6.png',];
    }
    this.n09c3 = function () {
        playerLeft = ['../../ui/player/n09_c3_left1.png','../../ui/player/n09_c3_left2.png','../../ui/player/n09_c3_left3.png','../../ui/player/n09_c3_left4.png','../../ui/player/n09_c3_left5.png','../../ui/player/n09_c3_left6.png',];
        playerUp = ['../../ui/player/n09_c3_up1.png','../../ui/player/n09_c3_up2.png','../../ui/player/n09_c3_up3.png','../../ui/player/n09_c3_up4.png','../../ui/player/n09_c3_up5.png','../../ui/player/n09_c3_up6.png',];
        playerRight = ['../../ui/player/n09_c3_right1.png','../../ui/player/n09_c3_right2.png','../../ui/player/n09_c3_right3.png','../../ui/player/n09_c3_right4.png','../../ui/player/n09_c3_right5.png','../../ui/player/n09_c3_right6.png',];
        playerDown = ['../../ui/player/n09_c3_down1.png','../../ui/player/n09_c3_down2.png','../../ui/player/n09_c3_down3.png','../../ui/player/n09_c3_down4.png','../../ui/player/n09_c3_down5.png','../../ui/player/n09_c3_down6.png',];
    }
    this.n09c4 = function () {
        playerLeft = ['../../ui/player/n09_c4_left1.png','../../ui/player/n09_c4_left2.png','../../ui/player/n09_c4_left3.png','../../ui/player/n09_c4_left4.png','../../ui/player/n09_c4_left5.png','../../ui/player/n09_c4_left6.png',];
        playerUp = ['../../ui/player/n09_c4_up1.png','../../ui/player/n09_c4_up2.png','../../ui/player/n09_c4_up3.png','../../ui/player/n09_c4_up4.png','../../ui/player/n09_c4_up5.png','../../ui/player/n09_c4_up6.png',];
        playerRight = ['../../ui/player/n09_c4_right1.png','../../ui/player/n09_c4_right2.png','../../ui/player/n09_c4_right3.png','../../ui/player/n09_c4_right4.png','../../ui/player/n09_c4_right5.png','../../ui/player/n09_c4_right6.png',];
        playerDown = ['../../ui/player/n09_c4_down1.png','../../ui/player/n09_c4_down2.png','../../ui/player/n09_c4_down3.png','../../ui/player/n09_c4_down4.png','../../ui/player/n09_c4_down5.png','../../ui/player/n09_c4_down6.png',];
    }
    this.n09c5 = function () {
        playerLeft = ['../../ui/player/n09_c5_left1.png','../../ui/player/n09_c5_left2.png','../../ui/player/n09_c5_left3.png','../../ui/player/n09_c5_left4.png','../../ui/player/n09_c5_left5.png','../../ui/player/n09_c5_left6.png',];
        playerUp = ['../../ui/player/n09_c5_up1.png','../../ui/player/n09_c5_up2.png','../../ui/player/n09_c5_up3.png','../../ui/player/n09_c5_up4.png','../../ui/player/n09_c5_up5.png','../../ui/player/n09_c5_up6.png',];
        playerRight = ['../../ui/player/n09_c5_right1.png','../../ui/player/n09_c5_right2.png','../../ui/player/n09_c5_right3.png','../../ui/player/n09_c5_right4.png','../../ui/player/n09_c5_right5.png','../../ui/player/n09_c5_right6.png',];
        playerDown = ['../../ui/player/n09_c5_down1.png','../../ui/player/n09_c5_down2.png','../../ui/player/n09_c5_down3.png','../../ui/player/n09_c5_down4.png','../../ui/player/n09_c5_down5.png','../../ui/player/n09_c5_down6.png',];
    }
    this.n09c6 = function () {
        playerLeft = ['../../ui/player/n09_c6_left1.png','../../ui/player/n09_c6_left2.png','../../ui/player/n09_c6_left3.png','../../ui/player/n09_c6_left4.png','../../ui/player/n09_c6_left5.png','../../ui/player/n09_c6_left6.png',];
        playerUp = ['../../ui/player/n09_c6_up1.png','../../ui/player/n09_c6_up2.png','../../ui/player/n09_c6_up3.png','../../ui/player/n09_c6_up4.png','../../ui/player/n09_c6_up5.png','../../ui/player/n09_c6_up6.png',];
        playerRight = ['../../ui/player/n09_c6_right1.png','../../ui/player/n09_c6_right2.png','../../ui/player/n09_c6_right3.png','../../ui/player/n09_c6_right4.png','../../ui/player/n09_c6_right5.png','../../ui/player/n09_c6_right6.png',];
        playerDown = ['../../ui/player/n09_c6_down1.png','../../ui/player/n09_c6_down2.png','../../ui/player/n09_c6_down3.png','../../ui/player/n09_c6_down4.png','../../ui/player/n09_c6_down5.png','../../ui/player/n09_c6_down6.png',];
    }
    this.n09c7 = function () {
        playerLeft = ['../../ui/player/n09_c7_left1.png','../../ui/player/n09_c7_left2.png','../../ui/player/n09_c7_left3.png','../../ui/player/n09_c7_left4.png','../../ui/player/n09_c7_left5.png','../../ui/player/n09_c7_left6.png',];
        playerUp = ['../../ui/player/n09_c7_up1.png','../../ui/player/n09_c7_up2.png','../../ui/player/n09_c7_up3.png','../../ui/player/n09_c7_up4.png','../../ui/player/n09_c7_up5.png','../../ui/player/n09_c7_up6.png',];
        playerRight = ['../../ui/player/n09_c7_right1.png','../../ui/player/n09_c7_right2.png','../../ui/player/n09_c7_right3.png','../../ui/player/n09_c7_right4.png','../../ui/player/n09_c7_right5.png','../../ui/player/n09_c7_right6.png',];
        playerDown = ['../../ui/player/n09_c7_down1.png','../../ui/player/n09_c7_down2.png','../../ui/player/n09_c7_down3.png','../../ui/player/n09_c7_down4.png','../../ui/player/n09_c7_down5.png','../../ui/player/n09_c7_down6.png',];
    }
    this.n09c8 = function () {
        playerLeft = ['../../ui/player/n09_c8_left1.png','../../ui/player/n09_c8_left2.png','../../ui/player/n09_c8_left3.png','../../ui/player/n09_c8_left4.png','../../ui/player/n09_c8_left5.png','../../ui/player/n09_c8_left6.png',];
        playerUp = ['../../ui/player/n09_c8_up1.png','../../ui/player/n09_c8_up2.png','../../ui/player/n09_c8_up3.png','../../ui/player/n09_c8_up4.png','../../ui/player/n09_c8_up5.png','../../ui/player/n09_c8_up6.png',];
        playerRight = ['../../ui/player/n09_c8_right1.png','../../ui/player/n09_c8_right2.png','../../ui/player/n09_c8_right3.png','../../ui/player/n09_c8_right4.png','../../ui/player/n09_c8_right5.png','../../ui/player/n09_c8_right6.png',];
        playerDown = ['../../ui/player/n09_c8_down1.png','../../ui/player/n09_c8_down2.png','../../ui/player/n09_c8_down3.png','../../ui/player/n09_c8_down4.png','../../ui/player/n09_c8_down5.png','../../ui/player/n09_c8_down6.png',];
    }
    
// n10-玛丽亚（序列图）
    this.n10c1 = function () {
        playerLeft = ['../../ui/player/n10_c1_left1.png','../../ui/player/n10_c1_left2.png','../../ui/player/n10_c1_left3.png','../../ui/player/n10_c1_left4.png','../../ui/player/n10_c1_left5.png','../../ui/player/n10_c1_left6.png',];
        playerUp = ['../../ui/player/n10_c1_up1.png','../../ui/player/n10_c1_up2.png','../../ui/player/n10_c1_up3.png','../../ui/player/n10_c1_up4.png','../../ui/player/n10_c1_up5.png','../../ui/player/n10_c1_up6.png',];
        playerRight = ['../../ui/player/n10_c1_right1.png','../../ui/player/n10_c1_right2.png','../../ui/player/n10_c1_right3.png','../../ui/player/n10_c1_right4.png','../../ui/player/n10_c1_right5.png','../../ui/player/n10_c1_right6.png',];
        playerDown = ['../../ui/player/n10_c1_down1.png','../../ui/player/n10_c1_down2.png','../../ui/player/n10_c1_down3.png','../../ui/player/n10_c1_down4.png','../../ui/player/n10_c1_down5.png','../../ui/player/n10_c1_down6.png',];
    }
    this.n10c2 = function () {
        playerLeft = ['../../ui/player/n10_c2_left1.png','../../ui/player/n10_c2_left2.png','../../ui/player/n10_c2_left3.png','../../ui/player/n10_c2_left4.png','../../ui/player/n10_c2_left5.png','../../ui/player/n10_c2_left6.png',];
        playerUp = ['../../ui/player/n10_c2_up1.png','../../ui/player/n10_c2_up2.png','../../ui/player/n10_c2_up3.png','../../ui/player/n10_c2_up4.png','../../ui/player/n10_c2_up5.png','../../ui/player/n10_c2_up6.png',];
        playerRight = ['../../ui/player/n10_c2_right1.png','../../ui/player/n10_c2_right2.png','../../ui/player/n10_c2_right3.png','../../ui/player/n10_c2_right4.png','../../ui/player/n10_c2_right5.png','../../ui/player/n10_c2_right6.png',];
        playerDown = ['../../ui/player/n10_c2_down1.png','../../ui/player/n10_c2_down2.png','../../ui/player/n10_c2_down3.png','../../ui/player/n10_c2_down4.png','../../ui/player/n10_c2_down5.png','../../ui/player/n10_c2_down6.png',];
    }
    this.n10c3 = function () {
        playerLeft = ['../../ui/player/n10_c3_left1.png','../../ui/player/n10_c3_left2.png','../../ui/player/n10_c3_left3.png','../../ui/player/n10_c3_left4.png','../../ui/player/n10_c3_left5.png','../../ui/player/n10_c3_left6.png',];
        playerUp = ['../../ui/player/n10_c3_up1.png','../../ui/player/n10_c3_up2.png','../../ui/player/n10_c3_up3.png','../../ui/player/n10_c3_up4.png','../../ui/player/n10_c3_up5.png','../../ui/player/n10_c3_up6.png',];
        playerRight = ['../../ui/player/n10_c3_right1.png','../../ui/player/n10_c3_right2.png','../../ui/player/n10_c3_right3.png','../../ui/player/n10_c3_right4.png','../../ui/player/n10_c3_right5.png','../../ui/player/n10_c3_right6.png',];
        playerDown = ['../../ui/player/n10_c3_down1.png','../../ui/player/n10_c3_down2.png','../../ui/player/n10_c3_down3.png','../../ui/player/n10_c3_down4.png','../../ui/player/n10_c3_down5.png','../../ui/player/n10_c3_down6.png',];
    }
    this.n10c4 = function () {
        playerLeft = ['../../ui/player/n10_c4_left1.png','../../ui/player/n10_c4_left2.png','../../ui/player/n10_c4_left3.png','../../ui/player/n10_c4_left4.png','../../ui/player/n10_c4_left5.png','../../ui/player/n10_c4_left6.png',];
        playerUp = ['../../ui/player/n10_c4_up1.png','../../ui/player/n10_c4_up2.png','../../ui/player/n10_c4_up3.png','../../ui/player/n10_c4_up4.png','../../ui/player/n10_c4_up5.png','../../ui/player/n10_c4_up6.png',];
        playerRight = ['../../ui/player/n10_c4_right1.png','../../ui/player/n10_c4_right2.png','../../ui/player/n10_c4_right3.png','../../ui/player/n10_c4_right4.png','../../ui/player/n10_c4_right5.png','../../ui/player/n10_c4_right6.png',];
        playerDown = ['../../ui/player/n10_c4_down1.png','../../ui/player/n10_c4_down2.png','../../ui/player/n10_c4_down3.png','../../ui/player/n10_c4_down4.png','../../ui/player/n10_c4_down5.png','../../ui/player/n10_c4_down6.png',];
    }
    this.n10c5 = function () {
        playerLeft = ['../../ui/player/n10_c5_left1.png','../../ui/player/n10_c5_left2.png','../../ui/player/n10_c5_left3.png','../../ui/player/n10_c5_left4.png','../../ui/player/n10_c5_left5.png','../../ui/player/n10_c5_left6.png',];
        playerUp = ['../../ui/player/n10_c5_up1.png','../../ui/player/n10_c5_up2.png','../../ui/player/n10_c5_up3.png','../../ui/player/n10_c5_up4.png','../../ui/player/n10_c5_up5.png','../../ui/player/n10_c5_up6.png',];
        playerRight = ['../../ui/player/n10_c5_right1.png','../../ui/player/n10_c5_right2.png','../../ui/player/n10_c5_right3.png','../../ui/player/n10_c5_right4.png','../../ui/player/n10_c5_right5.png','../../ui/player/n10_c5_right6.png',];
        playerDown = ['../../ui/player/n10_c5_down1.png','../../ui/player/n10_c5_down2.png','../../ui/player/n10_c5_down3.png','../../ui/player/n10_c5_down4.png','../../ui/player/n10_c5_down5.png','../../ui/player/n10_c5_down6.png',];
    }
    this.n10c6 = function () {
        playerLeft = ['../../ui/player/n10_c6_left1.png','../../ui/player/n10_c6_left2.png','../../ui/player/n10_c6_left3.png','../../ui/player/n10_c6_left4.png','../../ui/player/n10_c6_left5.png','../../ui/player/n10_c6_left6.png',];
        playerUp = ['../../ui/player/n10_c6_up1.png','../../ui/player/n10_c6_up2.png','../../ui/player/n10_c6_up3.png','../../ui/player/n10_c6_up4.png','../../ui/player/n10_c6_up5.png','../../ui/player/n10_c6_up6.png',];
        playerRight = ['../../ui/player/n10_c6_right1.png','../../ui/player/n10_c6_right2.png','../../ui/player/n10_c6_right3.png','../../ui/player/n10_c6_right4.png','../../ui/player/n10_c6_right5.png','../../ui/player/n10_c6_right6.png',];
        playerDown = ['../../ui/player/n10_c6_down1.png','../../ui/player/n10_c6_down2.png','../../ui/player/n10_c6_down3.png','../../ui/player/n10_c6_down4.png','../../ui/player/n10_c6_down5.png','../../ui/player/n10_c6_down6.png',];
    }
    this.n10c7 = function () {
        playerLeft = ['../../ui/player/n10_c7_left1.png','../../ui/player/n10_c7_left2.png','../../ui/player/n10_c7_left3.png','../../ui/player/n10_c7_left4.png','../../ui/player/n10_c7_left5.png','../../ui/player/n10_c7_left6.png',];
        playerUp = ['../../ui/player/n10_c7_up1.png','../../ui/player/n10_c7_up2.png','../../ui/player/n10_c7_up3.png','../../ui/player/n10_c7_up4.png','../../ui/player/n10_c7_up5.png','../../ui/player/n10_c7_up6.png',];
        playerRight = ['../../ui/player/n10_c7_right1.png','../../ui/player/n10_c7_right2.png','../../ui/player/n10_c7_right3.png','../../ui/player/n10_c7_right4.png','../../ui/player/n10_c7_right5.png','../../ui/player/n10_c7_right6.png',];
        playerDown = ['../../ui/player/n10_c7_down1.png','../../ui/player/n10_c7_down2.png','../../ui/player/n10_c7_down3.png','../../ui/player/n10_c7_down4.png','../../ui/player/n10_c7_down5.png','../../ui/player/n10_c7_down6.png',];
    }
    this.n10c8 = function () {
        playerLeft = ['../../ui/player/n10_c8_left1.png','../../ui/player/n10_c8_left2.png','../../ui/player/n10_c8_left3.png','../../ui/player/n10_c8_left4.png','../../ui/player/n10_c8_left5.png','../../ui/player/n10_c8_left6.png',];
        playerUp = ['../../ui/player/n10_c8_up1.png','../../ui/player/n10_c8_up2.png','../../ui/player/n10_c8_up3.png','../../ui/player/n10_c8_up4.png','../../ui/player/n10_c8_up5.png','../../ui/player/n10_c8_up6.png',];
        playerRight = ['../../ui/player/n10_c8_right1.png','../../ui/player/n10_c8_right2.png','../../ui/player/n10_c8_right3.png','../../ui/player/n10_c8_right4.png','../../ui/player/n10_c8_right5.png','../../ui/player/n10_c8_right6.png',];
        playerDown = ['../../ui/player/n10_c8_down1.png','../../ui/player/n10_c8_down2.png','../../ui/player/n10_c8_down3.png','../../ui/player/n10_c8_down4.png','../../ui/player/n10_c8_down5.png','../../ui/player/n10_c8_down6.png',];
    }

// n11-海王子（序列图）
    this.n11c1 = function () {
        playerLeft = ['../../ui/player/n11_c1_left1.png','../../ui/player/n11_c1_left2.png','../../ui/player/n11_c1_left3.png','../../ui/player/n11_c1_left4.png','../../ui/player/n11_c1_left5.png','../../ui/player/n11_c1_left6.png',];
        playerUp = ['../../ui/player/n11_c1_up1.png','../../ui/player/n11_c1_up2.png','../../ui/player/n11_c1_up3.png','../../ui/player/n11_c1_up4.png','../../ui/player/n11_c1_up5.png','../../ui/player/n11_c1_up6.png',];
        playerRight = ['../../ui/player/n11_c1_right1.png','../../ui/player/n11_c1_right2.png','../../ui/player/n11_c1_right3.png','../../ui/player/n11_c1_right4.png','../../ui/player/n11_c1_right5.png','../../ui/player/n11_c1_right6.png',];
        playerDown = ['../../ui/player/n11_c1_down1.png','../../ui/player/n11_c1_down2.png','../../ui/player/n11_c1_down3.png','../../ui/player/n11_c1_down4.png','../../ui/player/n11_c1_down5.png','../../ui/player/n11_c1_down6.png',];
    }
    this.n11c2 = function () {
        playerLeft = ['../../ui/player/n11_c2_left1.png','../../ui/player/n11_c2_left2.png','../../ui/player/n11_c2_left3.png','../../ui/player/n11_c2_left4.png','../../ui/player/n11_c2_left5.png','../../ui/player/n11_c2_left6.png',];
        playerUp = ['../../ui/player/n11_c2_up1.png','../../ui/player/n11_c2_up2.png','../../ui/player/n11_c2_up3.png','../../ui/player/n11_c2_up4.png','../../ui/player/n11_c2_up5.png','../../ui/player/n11_c2_up6.png',];
        playerRight = ['../../ui/player/n11_c2_right1.png','../../ui/player/n11_c2_right2.png','../../ui/player/n11_c2_right3.png','../../ui/player/n11_c2_right4.png','../../ui/player/n11_c2_right5.png','../../ui/player/n11_c2_right6.png',];
        playerDown = ['../../ui/player/n11_c2_down1.png','../../ui/player/n11_c2_down2.png','../../ui/player/n11_c2_down3.png','../../ui/player/n11_c2_down4.png','../../ui/player/n11_c2_down5.png','../../ui/player/n11_c2_down6.png',];
    }
    this.n11c3 = function () {
        playerLeft = ['../../ui/player/n11_c3_left1.png','../../ui/player/n11_c3_left2.png','../../ui/player/n11_c3_left3.png','../../ui/player/n11_c3_left4.png','../../ui/player/n11_c3_left5.png','../../ui/player/n11_c3_left6.png',];
        playerUp = ['../../ui/player/n11_c3_up1.png','../../ui/player/n11_c3_up2.png','../../ui/player/n11_c3_up3.png','../../ui/player/n11_c3_up4.png','../../ui/player/n11_c3_up5.png','../../ui/player/n11_c3_up6.png',];
        playerRight = ['../../ui/player/n11_c3_right1.png','../../ui/player/n11_c3_right2.png','../../ui/player/n11_c3_right3.png','../../ui/player/n11_c3_right4.png','../../ui/player/n11_c3_right5.png','../../ui/player/n11_c3_right6.png',];
        playerDown = ['../../ui/player/n11_c3_down1.png','../../ui/player/n11_c3_down2.png','../../ui/player/n11_c3_down3.png','../../ui/player/n11_c3_down4.png','../../ui/player/n11_c3_down5.png','../../ui/player/n11_c3_down6.png',];
    }
    this.n11c4 = function () {
        playerLeft = ['../../ui/player/n11_c4_left1.png','../../ui/player/n11_c4_left2.png','../../ui/player/n11_c4_left3.png','../../ui/player/n11_c4_left4.png','../../ui/player/n11_c4_left5.png','../../ui/player/n11_c4_left6.png',];
        playerUp = ['../../ui/player/n11_c4_up1.png','../../ui/player/n11_c4_up2.png','../../ui/player/n11_c4_up3.png','../../ui/player/n11_c4_up4.png','../../ui/player/n11_c4_up5.png','../../ui/player/n11_c4_up6.png',];
        playerRight = ['../../ui/player/n11_c4_right1.png','../../ui/player/n11_c4_right2.png','../../ui/player/n11_c4_right3.png','../../ui/player/n11_c4_right4.png','../../ui/player/n11_c4_right5.png','../../ui/player/n11_c4_right6.png',];
        playerDown = ['../../ui/player/n11_c4_down1.png','../../ui/player/n11_c4_down2.png','../../ui/player/n11_c4_down3.png','../../ui/player/n11_c4_down4.png','../../ui/player/n11_c4_down5.png','../../ui/player/n11_c4_down6.png',];
    }
    this.n11c5 = function () {
        playerLeft = ['../../ui/player/n11_c5_left1.png','../../ui/player/n11_c5_left2.png','../../ui/player/n11_c5_left3.png','../../ui/player/n11_c5_left4.png','../../ui/player/n11_c5_left5.png','../../ui/player/n11_c5_left6.png',];
        playerUp = ['../../ui/player/n11_c5_up1.png','../../ui/player/n11_c5_up2.png','../../ui/player/n11_c5_up3.png','../../ui/player/n11_c5_up4.png','../../ui/player/n11_c5_up5.png','../../ui/player/n11_c5_up6.png',];
        playerRight = ['../../ui/player/n11_c5_right1.png','../../ui/player/n11_c5_right2.png','../../ui/player/n11_c5_right3.png','../../ui/player/n11_c5_right4.png','../../ui/player/n11_c5_right5.png','../../ui/player/n11_c5_right6.png',];
        playerDown = ['../../ui/player/n11_c5_down1.png','../../ui/player/n11_c5_down2.png','../../ui/player/n11_c5_down3.png','../../ui/player/n11_c5_down4.png','../../ui/player/n11_c5_down5.png','../../ui/player/n11_c5_down6.png',];
    }
    this.n11c6 = function () {
        playerLeft = ['../../ui/player/n11_c6_left1.png','../../ui/player/n11_c6_left2.png','../../ui/player/n11_c6_left3.png','../../ui/player/n11_c6_left4.png','../../ui/player/n11_c6_left5.png','../../ui/player/n11_c6_left6.png',];
        playerUp = ['../../ui/player/n11_c6_up1.png','../../ui/player/n11_c6_up2.png','../../ui/player/n11_c6_up3.png','../../ui/player/n11_c6_up4.png','../../ui/player/n11_c6_up5.png','../../ui/player/n11_c6_up6.png',];
        playerRight = ['../../ui/player/n11_c6_right1.png','../../ui/player/n11_c6_right2.png','../../ui/player/n11_c6_right3.png','../../ui/player/n11_c6_right4.png','../../ui/player/n11_c6_right5.png','../../ui/player/n11_c6_right6.png',];
        playerDown = ['../../ui/player/n11_c6_down1.png','../../ui/player/n11_c6_down2.png','../../ui/player/n11_c6_down3.png','../../ui/player/n11_c6_down4.png','../../ui/player/n11_c6_down5.png','../../ui/player/n11_c6_down6.png',];
    }
    this.n11c7 = function () {
        playerLeft = ['../../ui/player/n11_c7_left1.png','../../ui/player/n11_c7_left2.png','../../ui/player/n11_c7_left3.png','../../ui/player/n11_c7_left4.png','../../ui/player/n11_c7_left5.png','../../ui/player/n11_c7_left6.png',];
        playerUp = ['../../ui/player/n11_c7_up1.png','../../ui/player/n11_c7_up2.png','../../ui/player/n11_c7_up3.png','../../ui/player/n11_c7_up4.png','../../ui/player/n11_c7_up5.png','../../ui/player/n11_c7_up6.png',];
        playerRight = ['../../ui/player/n11_c7_right1.png','../../ui/player/n11_c7_right2.png','../../ui/player/n11_c7_right3.png','../../ui/player/n11_c7_right4.png','../../ui/player/n11_c7_right5.png','../../ui/player/n11_c7_right6.png',];
        playerDown = ['../../ui/player/n11_c7_down1.png','../../ui/player/n11_c7_down2.png','../../ui/player/n11_c7_down3.png','../../ui/player/n11_c7_down4.png','../../ui/player/n11_c7_down5.png','../../ui/player/n11_c7_down6.png',];
    }
    this.n11c8 = function () {
        playerLeft = ['../../ui/player/n11_c8_left1.png','../../ui/player/n11_c8_left2.png','../../ui/player/n11_c8_left3.png','../../ui/player/n11_c8_left4.png','../../ui/player/n11_c8_left5.png','../../ui/player/n11_c8_left6.png',];
        playerUp = ['../../ui/player/n11_c8_up1.png','../../ui/player/n11_c8_up2.png','../../ui/player/n11_c8_up3.png','../../ui/player/n11_c8_up4.png','../../ui/player/n11_c8_up5.png','../../ui/player/n11_c8_up6.png',];
        playerRight = ['../../ui/player/n11_c8_right1.png','../../ui/player/n11_c8_right2.png','../../ui/player/n11_c8_right3.png','../../ui/player/n11_c8_right4.png','../../ui/player/n11_c8_right5.png','../../ui/player/n11_c8_right6.png',];
        playerDown = ['../../ui/player/n11_c8_down1.png','../../ui/player/n11_c8_down2.png','../../ui/player/n11_c8_down3.png','../../ui/player/n11_c8_down4.png','../../ui/player/n11_c8_down5.png','../../ui/player/n11_c8_down6.png',];
    }    

// n12-伊丹（序列图）
    this.n12c1 = function () {
        playerLeft = ['../../ui/player/n12_c1_left1.png','../../ui/player/n12_c1_left2.png','../../ui/player/n12_c1_left3.png','../../ui/player/n12_c1_left4.png','../../ui/player/n12_c1_left5.png','../../ui/player/n12_c1_left6.png',];
        playerUp = ['../../ui/player/n12_c1_up1.png','../../ui/player/n12_c1_up2.png','../../ui/player/n12_c1_up3.png','../../ui/player/n12_c1_up4.png','../../ui/player/n12_c1_up5.png','../../ui/player/n12_c1_up6.png',];
        playerRight = ['../../ui/player/n12_c1_right1.png','../../ui/player/n12_c1_right2.png','../../ui/player/n12_c1_right3.png','../../ui/player/n12_c1_right4.png','../../ui/player/n12_c1_right5.png','../../ui/player/n12_c1_right6.png',];
        playerDown = ['../../ui/player/n12_c1_down1.png','../../ui/player/n12_c1_down2.png','../../ui/player/n12_c1_down3.png','../../ui/player/n12_c1_down4.png','../../ui/player/n12_c1_down5.png','../../ui/player/n12_c1_down6.png',];
    }
    this.n12c2 = function () {
        playerLeft = ['../../ui/player/n12_c2_left1.png','../../ui/player/n12_c2_left2.png','../../ui/player/n12_c2_left3.png','../../ui/player/n12_c2_left4.png','../../ui/player/n12_c2_left5.png','../../ui/player/n12_c2_left6.png',];
        playerUp = ['../../ui/player/n12_c2_up1.png','../../ui/player/n12_c2_up2.png','../../ui/player/n12_c2_up3.png','../../ui/player/n12_c2_up4.png','../../ui/player/n12_c2_up5.png','../../ui/player/n12_c2_up6.png',];
        playerRight = ['../../ui/player/n12_c2_right1.png','../../ui/player/n12_c2_right2.png','../../ui/player/n12_c2_right3.png','../../ui/player/n12_c2_right4.png','../../ui/player/n12_c2_right5.png','../../ui/player/n12_c2_right6.png',];
        playerDown = ['../../ui/player/n12_c2_down1.png','../../ui/player/n12_c2_down2.png','../../ui/player/n12_c2_down3.png','../../ui/player/n12_c2_down4.png','../../ui/player/n12_c2_down5.png','../../ui/player/n12_c2_down6.png',];
    }
    this.n12c3 = function () {
        playerLeft = ['../../ui/player/n12_c3_left1.png','../../ui/player/n12_c3_left2.png','../../ui/player/n12_c3_left3.png','../../ui/player/n12_c3_left4.png','../../ui/player/n12_c3_left5.png','../../ui/player/n12_c3_left6.png',];
        playerUp = ['../../ui/player/n12_c3_up1.png','../../ui/player/n12_c3_up2.png','../../ui/player/n12_c3_up3.png','../../ui/player/n12_c3_up4.png','../../ui/player/n12_c3_up5.png','../../ui/player/n12_c3_up6.png',];
        playerRight = ['../../ui/player/n12_c3_right1.png','../../ui/player/n12_c3_right2.png','../../ui/player/n12_c3_right3.png','../../ui/player/n12_c3_right4.png','../../ui/player/n12_c3_right5.png','../../ui/player/n12_c3_right6.png',];
        playerDown = ['../../ui/player/n12_c3_down1.png','../../ui/player/n12_c3_down2.png','../../ui/player/n12_c3_down3.png','../../ui/player/n12_c3_down4.png','../../ui/player/n12_c3_down5.png','../../ui/player/n12_c3_down6.png',];
    }
    this.n12c4 = function () {
        playerLeft = ['../../ui/player/n12_c4_left1.png','../../ui/player/n12_c4_left2.png','../../ui/player/n12_c4_left3.png','../../ui/player/n12_c4_left4.png','../../ui/player/n12_c4_left5.png','../../ui/player/n12_c4_left6.png',];
        playerUp = ['../../ui/player/n12_c4_up1.png','../../ui/player/n12_c4_up2.png','../../ui/player/n12_c4_up3.png','../../ui/player/n12_c4_up4.png','../../ui/player/n12_c4_up5.png','../../ui/player/n12_c4_up6.png',];
        playerRight = ['../../ui/player/n12_c4_right1.png','../../ui/player/n12_c4_right2.png','../../ui/player/n12_c4_right3.png','../../ui/player/n12_c4_right4.png','../../ui/player/n12_c4_right5.png','../../ui/player/n12_c4_right6.png',];
        playerDown = ['../../ui/player/n12_c4_down1.png','../../ui/player/n12_c4_down2.png','../../ui/player/n12_c4_down3.png','../../ui/player/n12_c4_down4.png','../../ui/player/n12_c4_down5.png','../../ui/player/n12_c4_down6.png',];
    }
    this.n12c5 = function () {
        playerLeft = ['../../ui/player/n12_c5_left1.png','../../ui/player/n12_c5_left2.png','../../ui/player/n12_c5_left3.png','../../ui/player/n12_c5_left4.png','../../ui/player/n12_c5_left5.png','../../ui/player/n12_c5_left6.png',];
        playerUp = ['../../ui/player/n12_c5_up1.png','../../ui/player/n12_c5_up2.png','../../ui/player/n12_c5_up3.png','../../ui/player/n12_c5_up4.png','../../ui/player/n12_c5_up5.png','../../ui/player/n12_c5_up6.png',];
        playerRight = ['../../ui/player/n12_c5_right1.png','../../ui/player/n12_c5_right2.png','../../ui/player/n12_c5_right3.png','../../ui/player/n12_c5_right4.png','../../ui/player/n12_c5_right5.png','../../ui/player/n12_c5_right6.png',];
        playerDown = ['../../ui/player/n12_c5_down1.png','../../ui/player/n12_c5_down2.png','../../ui/player/n12_c5_down3.png','../../ui/player/n12_c5_down4.png','../../ui/player/n12_c5_down5.png','../../ui/player/n12_c5_down6.png',];
    }
    this.n12c6 = function () {
        playerLeft = ['../../ui/player/n12_c6_left1.png','../../ui/player/n12_c6_left2.png','../../ui/player/n12_c6_left3.png','../../ui/player/n12_c6_left4.png','../../ui/player/n12_c6_left5.png','../../ui/player/n12_c6_left6.png',];
        playerUp = ['../../ui/player/n12_c6_up1.png','../../ui/player/n12_c6_up2.png','../../ui/player/n12_c6_up3.png','../../ui/player/n12_c6_up4.png','../../ui/player/n12_c6_up5.png','../../ui/player/n12_c6_up6.png',];
        playerRight = ['../../ui/player/n12_c6_right1.png','../../ui/player/n12_c6_right2.png','../../ui/player/n12_c6_right3.png','../../ui/player/n12_c6_right4.png','../../ui/player/n12_c6_right5.png','../../ui/player/n12_c6_right6.png',];
        playerDown = ['../../ui/player/n12_c6_down1.png','../../ui/player/n12_c6_down2.png','../../ui/player/n12_c6_down3.png','../../ui/player/n12_c6_down4.png','../../ui/player/n12_c6_down5.png','../../ui/player/n12_c6_down6.png',];
    }
    this.n12c7 = function () {
        playerLeft = ['../../ui/player/n12_c7_left1.png','../../ui/player/n12_c7_left2.png','../../ui/player/n12_c7_left3.png','../../ui/player/n12_c7_left4.png','../../ui/player/n12_c7_left5.png','../../ui/player/n12_c7_left6.png',];
        playerUp = ['../../ui/player/n12_c7_up1.png','../../ui/player/n12_c7_up2.png','../../ui/player/n12_c7_up3.png','../../ui/player/n12_c7_up4.png','../../ui/player/n12_c7_up5.png','../../ui/player/n12_c7_up6.png',];
        playerRight = ['../../ui/player/n12_c7_right1.png','../../ui/player/n12_c7_right2.png','../../ui/player/n12_c7_right3.png','../../ui/player/n12_c7_right4.png','../../ui/player/n12_c7_right5.png','../../ui/player/n12_c7_right6.png',];
        playerDown = ['../../ui/player/n12_c7_down1.png','../../ui/player/n12_c7_down2.png','../../ui/player/n12_c7_down3.png','../../ui/player/n12_c7_down4.png','../../ui/player/n12_c7_down5.png','../../ui/player/n12_c7_down6.png',];
    }
    this.n12c8 = function () {
        playerLeft = ['../../ui/player/n12_c8_left1.png','../../ui/player/n12_c8_left2.png','../../ui/player/n12_c8_left3.png','../../ui/player/n12_c8_left4.png','../../ui/player/n12_c8_left5.png','../../ui/player/n12_c8_left6.png',];
        playerUp = ['../../ui/player/n12_c8_up1.png','../../ui/player/n12_c8_up2.png','../../ui/player/n12_c8_up3.png','../../ui/player/n12_c8_up4.png','../../ui/player/n12_c8_up5.png','../../ui/player/n12_c8_up6.png',];
        playerRight = ['../../ui/player/n12_c8_right1.png','../../ui/player/n12_c8_right2.png','../../ui/player/n12_c8_right3.png','../../ui/player/n12_c8_right4.png','../../ui/player/n12_c8_right5.png','../../ui/player/n12_c8_right6.png',];
        playerDown = ['../../ui/player/n12_c8_down1.png','../../ui/player/n12_c8_down2.png','../../ui/player/n12_c8_down3.png','../../ui/player/n12_c8_down4.png','../../ui/player/n12_c8_down5.png','../../ui/player/n12_c8_down6.png',];
    }   

// n13-克莉丝（序列图）
    this.n13c1 = function () {
        playerLeft = ['../../ui/player/n13_c1_left1.png','../../ui/player/n13_c1_left2.png','../../ui/player/n13_c1_left3.png','../../ui/player/n13_c1_left4.png','../../ui/player/n13_c1_left5.png','../../ui/player/n13_c1_left6.png',];
        playerUp = ['../../ui/player/n13_c1_up1.png','../../ui/player/n13_c1_up2.png','../../ui/player/n13_c1_up3.png','../../ui/player/n13_c1_up4.png','../../ui/player/n13_c1_up5.png','../../ui/player/n13_c1_up6.png',];
        playerRight = ['../../ui/player/n13_c1_right1.png','../../ui/player/n13_c1_right2.png','../../ui/player/n13_c1_right3.png','../../ui/player/n13_c1_right4.png','../../ui/player/n13_c1_right5.png','../../ui/player/n13_c1_right6.png',];
        playerDown = ['../../ui/player/n13_c1_down1.png','../../ui/player/n13_c1_down2.png','../../ui/player/n13_c1_down3.png','../../ui/player/n13_c1_down4.png','../../ui/player/n13_c1_down5.png','../../ui/player/n13_c1_down6.png',];
    }
    this.n13c2 = function () {
        playerLeft = ['../../ui/player/n13_c2_left1.png','../../ui/player/n13_c2_left2.png','../../ui/player/n13_c2_left3.png','../../ui/player/n13_c2_left4.png','../../ui/player/n13_c2_left5.png','../../ui/player/n13_c2_left6.png',];
        playerUp = ['../../ui/player/n13_c2_up1.png','../../ui/player/n13_c2_up2.png','../../ui/player/n13_c2_up3.png','../../ui/player/n13_c2_up4.png','../../ui/player/n13_c2_up5.png','../../ui/player/n13_c2_up6.png',];
        playerRight = ['../../ui/player/n13_c2_right1.png','../../ui/player/n13_c2_right2.png','../../ui/player/n13_c2_right3.png','../../ui/player/n13_c2_right4.png','../../ui/player/n13_c2_right5.png','../../ui/player/n13_c2_right6.png',];
        playerDown = ['../../ui/player/n13_c2_down1.png','../../ui/player/n13_c2_down2.png','../../ui/player/n13_c2_down3.png','../../ui/player/n13_c2_down4.png','../../ui/player/n13_c2_down5.png','../../ui/player/n13_c2_down6.png',];
    }
    this.n13c3 = function () {
        playerLeft = ['../../ui/player/n13_c3_left1.png','../../ui/player/n13_c3_left2.png','../../ui/player/n13_c3_left3.png','../../ui/player/n13_c3_left4.png','../../ui/player/n13_c3_left5.png','../../ui/player/n13_c3_left6.png',];
        playerUp = ['../../ui/player/n13_c3_up1.png','../../ui/player/n13_c3_up2.png','../../ui/player/n13_c3_up3.png','../../ui/player/n13_c3_up4.png','../../ui/player/n13_c3_up5.png','../../ui/player/n13_c3_up6.png',];
        playerRight = ['../../ui/player/n13_c3_right1.png','../../ui/player/n13_c3_right2.png','../../ui/player/n13_c3_right3.png','../../ui/player/n13_c3_right4.png','../../ui/player/n13_c3_right5.png','../../ui/player/n13_c3_right6.png',];
        playerDown = ['../../ui/player/n13_c3_down1.png','../../ui/player/n13_c3_down2.png','../../ui/player/n13_c3_down3.png','../../ui/player/n13_c3_down4.png','../../ui/player/n13_c3_down5.png','../../ui/player/n13_c3_down6.png',];
    }
    this.n13c4 = function () {
        playerLeft = ['../../ui/player/n13_c4_left1.png','../../ui/player/n13_c4_left2.png','../../ui/player/n13_c4_left3.png','../../ui/player/n13_c4_left4.png','../../ui/player/n13_c4_left5.png','../../ui/player/n13_c4_left6.png',];
        playerUp = ['../../ui/player/n13_c4_up1.png','../../ui/player/n13_c4_up2.png','../../ui/player/n13_c4_up3.png','../../ui/player/n13_c4_up4.png','../../ui/player/n13_c4_up5.png','../../ui/player/n13_c4_up6.png',];
        playerRight = ['../../ui/player/n13_c4_right1.png','../../ui/player/n13_c4_right2.png','../../ui/player/n13_c4_right3.png','../../ui/player/n13_c4_right4.png','../../ui/player/n13_c4_right5.png','../../ui/player/n13_c4_right6.png',];
        playerDown = ['../../ui/player/n13_c4_down1.png','../../ui/player/n13_c4_down2.png','../../ui/player/n13_c4_down3.png','../../ui/player/n13_c4_down4.png','../../ui/player/n13_c4_down5.png','../../ui/player/n13_c4_down6.png',];
    }
    this.n13c5 = function () {
        playerLeft = ['../../ui/player/n13_c5_left1.png','../../ui/player/n13_c5_left2.png','../../ui/player/n13_c5_left3.png','../../ui/player/n13_c5_left4.png','../../ui/player/n13_c5_left5.png','../../ui/player/n13_c5_left6.png',];
        playerUp = ['../../ui/player/n13_c5_up1.png','../../ui/player/n13_c5_up2.png','../../ui/player/n13_c5_up3.png','../../ui/player/n13_c5_up4.png','../../ui/player/n13_c5_up5.png','../../ui/player/n13_c5_up6.png',];
        playerRight = ['../../ui/player/n13_c5_right1.png','../../ui/player/n13_c5_right2.png','../../ui/player/n13_c5_right3.png','../../ui/player/n13_c5_right4.png','../../ui/player/n13_c5_right5.png','../../ui/player/n13_c5_right6.png',];
        playerDown = ['../../ui/player/n13_c5_down1.png','../../ui/player/n13_c5_down2.png','../../ui/player/n13_c5_down3.png','../../ui/player/n13_c5_down4.png','../../ui/player/n13_c5_down5.png','../../ui/player/n13_c5_down6.png',];
    }
    this.n13c6 = function () {
        playerLeft = ['../../ui/player/n13_c6_left1.png','../../ui/player/n13_c6_left2.png','../../ui/player/n13_c6_left3.png','../../ui/player/n13_c6_left4.png','../../ui/player/n13_c6_left5.png','../../ui/player/n13_c6_left6.png',];
        playerUp = ['../../ui/player/n13_c6_up1.png','../../ui/player/n13_c6_up2.png','../../ui/player/n13_c6_up3.png','../../ui/player/n13_c6_up4.png','../../ui/player/n13_c6_up5.png','../../ui/player/n13_c6_up6.png',];
        playerRight = ['../../ui/player/n13_c6_right1.png','../../ui/player/n13_c6_right2.png','../../ui/player/n13_c6_right3.png','../../ui/player/n13_c6_right4.png','../../ui/player/n13_c6_right5.png','../../ui/player/n13_c6_right6.png',];
        playerDown = ['../../ui/player/n13_c6_down1.png','../../ui/player/n13_c6_down2.png','../../ui/player/n13_c6_down3.png','../../ui/player/n13_c6_down4.png','../../ui/player/n13_c6_down5.png','../../ui/player/n13_c6_down6.png',];
    }
    this.n13c7 = function () {
        playerLeft = ['../../ui/player/n13_c7_left1.png','../../ui/player/n13_c7_left2.png','../../ui/player/n13_c7_left3.png','../../ui/player/n13_c7_left4.png','../../ui/player/n13_c7_left5.png','../../ui/player/n13_c7_left6.png',];
        playerUp = ['../../ui/player/n13_c7_up1.png','../../ui/player/n13_c7_up2.png','../../ui/player/n13_c7_up3.png','../../ui/player/n13_c7_up4.png','../../ui/player/n13_c7_up5.png','../../ui/player/n13_c7_up6.png',];
        playerRight = ['../../ui/player/n13_c7_right1.png','../../ui/player/n13_c7_right2.png','../../ui/player/n13_c7_right3.png','../../ui/player/n13_c7_right4.png','../../ui/player/n13_c7_right5.png','../../ui/player/n13_c7_right6.png',];
        playerDown = ['../../ui/player/n13_c7_down1.png','../../ui/player/n13_c7_down2.png','../../ui/player/n13_c7_down3.png','../../ui/player/n13_c7_down4.png','../../ui/player/n13_c7_down5.png','../../ui/player/n13_c7_down6.png',];
    }
    this.n13c8 = function () {
        playerLeft = ['../../ui/player/n13_c8_left1.png','../../ui/player/n13_c8_left2.png','../../ui/player/n13_c8_left3.png','../../ui/player/n13_c8_left4.png','../../ui/player/n13_c8_left5.png','../../ui/player/n13_c8_left6.png',];
        playerUp = ['../../ui/player/n13_c8_up1.png','../../ui/player/n13_c8_up2.png','../../ui/player/n13_c8_up3.png','../../ui/player/n13_c8_up4.png','../../ui/player/n13_c8_up5.png','../../ui/player/n13_c8_up6.png',];
        playerRight = ['../../ui/player/n13_c8_right1.png','../../ui/player/n13_c8_right2.png','../../ui/player/n13_c8_right3.png','../../ui/player/n13_c8_right4.png','../../ui/player/n13_c8_right5.png','../../ui/player/n13_c8_right6.png',];
        playerDown = ['../../ui/player/n13_c8_down1.png','../../ui/player/n13_c8_down2.png','../../ui/player/n13_c8_down3.png','../../ui/player/n13_c8_down4.png','../../ui/player/n13_c8_down5.png','../../ui/player/n13_c8_down6.png',];
    } 

// n14-多吉（序列图）
    this.n14c1 = function () {
        playerLeft = ['../../ui/player/n14_c1_left1.png','../../ui/player/n14_c1_left2.png','../../ui/player/n14_c1_left3.png','../../ui/player/n14_c1_left4.png','../../ui/player/n14_c1_left5.png','../../ui/player/n14_c1_left6.png',];
        playerUp = ['../../ui/player/n14_c1_up1.png','../../ui/player/n14_c1_up2.png','../../ui/player/n14_c1_up3.png','../../ui/player/n14_c1_up4.png','../../ui/player/n14_c1_up5.png','../../ui/player/n14_c1_up6.png',];
        playerRight = ['../../ui/player/n14_c1_right1.png','../../ui/player/n14_c1_right2.png','../../ui/player/n14_c1_right3.png','../../ui/player/n14_c1_right4.png','../../ui/player/n14_c1_right5.png','../../ui/player/n14_c1_right6.png',];
        playerDown = ['../../ui/player/n14_c1_down1.png','../../ui/player/n14_c1_down2.png','../../ui/player/n14_c1_down3.png','../../ui/player/n14_c1_down4.png','../../ui/player/n14_c1_down5.png','../../ui/player/n14_c1_down6.png',];
    }
    this.n14c2 = function () {
        playerLeft = ['../../ui/player/n14_c2_left1.png','../../ui/player/n14_c2_left2.png','../../ui/player/n14_c2_left3.png','../../ui/player/n14_c2_left4.png','../../ui/player/n14_c2_left5.png','../../ui/player/n14_c2_left6.png',];
        playerUp = ['../../ui/player/n14_c2_up1.png','../../ui/player/n14_c2_up2.png','../../ui/player/n14_c2_up3.png','../../ui/player/n14_c2_up4.png','../../ui/player/n14_c2_up5.png','../../ui/player/n14_c2_up6.png',];
        playerRight = ['../../ui/player/n14_c2_right1.png','../../ui/player/n14_c2_right2.png','../../ui/player/n14_c2_right3.png','../../ui/player/n14_c2_right4.png','../../ui/player/n14_c2_right5.png','../../ui/player/n14_c2_right6.png',];
        playerDown = ['../../ui/player/n14_c2_down1.png','../../ui/player/n14_c2_down2.png','../../ui/player/n14_c2_down3.png','../../ui/player/n14_c2_down4.png','../../ui/player/n14_c2_down5.png','../../ui/player/n14_c2_down6.png',];
    }
    this.n14c3 = function () {
        playerLeft = ['../../ui/player/n14_c3_left1.png','../../ui/player/n14_c3_left2.png','../../ui/player/n14_c3_left3.png','../../ui/player/n14_c3_left4.png','../../ui/player/n14_c3_left5.png','../../ui/player/n14_c3_left6.png',];
        playerUp = ['../../ui/player/n14_c3_up1.png','../../ui/player/n14_c3_up2.png','../../ui/player/n14_c3_up3.png','../../ui/player/n14_c3_up4.png','../../ui/player/n14_c3_up5.png','../../ui/player/n14_c3_up6.png',];
        playerRight = ['../../ui/player/n14_c3_right1.png','../../ui/player/n14_c3_right2.png','../../ui/player/n14_c3_right3.png','../../ui/player/n14_c3_right4.png','../../ui/player/n14_c3_right5.png','../../ui/player/n14_c3_right6.png',];
        playerDown = ['../../ui/player/n14_c3_down1.png','../../ui/player/n14_c3_down2.png','../../ui/player/n14_c3_down3.png','../../ui/player/n14_c3_down4.png','../../ui/player/n14_c3_down5.png','../../ui/player/n14_c3_down6.png',];
    }
    this.n14c4 = function () {
        playerLeft = ['../../ui/player/n14_c4_left1.png','../../ui/player/n14_c4_left2.png','../../ui/player/n14_c4_left3.png','../../ui/player/n14_c4_left4.png','../../ui/player/n14_c4_left5.png','../../ui/player/n14_c4_left6.png',];
        playerUp = ['../../ui/player/n14_c4_up1.png','../../ui/player/n14_c4_up2.png','../../ui/player/n14_c4_up3.png','../../ui/player/n14_c4_up4.png','../../ui/player/n14_c4_up5.png','../../ui/player/n14_c4_up6.png',];
        playerRight = ['../../ui/player/n14_c4_right1.png','../../ui/player/n14_c4_right2.png','../../ui/player/n14_c4_right3.png','../../ui/player/n14_c4_right4.png','../../ui/player/n14_c4_right5.png','../../ui/player/n14_c4_right6.png',];
        playerDown = ['../../ui/player/n14_c4_down1.png','../../ui/player/n14_c4_down2.png','../../ui/player/n14_c4_down3.png','../../ui/player/n14_c4_down4.png','../../ui/player/n14_c4_down5.png','../../ui/player/n14_c4_down6.png',];
    }
    this.n14c5 = function () {
        playerLeft = ['../../ui/player/n14_c5_left1.png','../../ui/player/n14_c5_left2.png','../../ui/player/n14_c5_left3.png','../../ui/player/n14_c5_left4.png','../../ui/player/n14_c5_left5.png','../../ui/player/n14_c5_left6.png',];
        playerUp = ['../../ui/player/n14_c5_up1.png','../../ui/player/n14_c5_up2.png','../../ui/player/n14_c5_up3.png','../../ui/player/n14_c5_up4.png','../../ui/player/n14_c5_up5.png','../../ui/player/n14_c5_up6.png',];
        playerRight = ['../../ui/player/n14_c5_right1.png','../../ui/player/n14_c5_right2.png','../../ui/player/n14_c5_right3.png','../../ui/player/n14_c5_right4.png','../../ui/player/n14_c5_right5.png','../../ui/player/n14_c5_right6.png',];
        playerDown = ['../../ui/player/n14_c5_down1.png','../../ui/player/n14_c5_down2.png','../../ui/player/n14_c5_down3.png','../../ui/player/n14_c5_down4.png','../../ui/player/n14_c5_down5.png','../../ui/player/n14_c5_down6.png',];
    }
    this.n14c6 = function () {
        playerLeft = ['../../ui/player/n14_c6_left1.png','../../ui/player/n14_c6_left2.png','../../ui/player/n14_c6_left3.png','../../ui/player/n14_c6_left4.png','../../ui/player/n14_c6_left5.png','../../ui/player/n14_c6_left6.png',];
        playerUp = ['../../ui/player/n14_c6_up1.png','../../ui/player/n14_c6_up2.png','../../ui/player/n14_c6_up3.png','../../ui/player/n14_c6_up4.png','../../ui/player/n14_c6_up5.png','../../ui/player/n14_c6_up6.png',];
        playerRight = ['../../ui/player/n14_c6_right1.png','../../ui/player/n14_c6_right2.png','../../ui/player/n14_c6_right3.png','../../ui/player/n14_c6_right4.png','../../ui/player/n14_c6_right5.png','../../ui/player/n14_c6_right6.png',];
        playerDown = ['../../ui/player/n14_c6_down1.png','../../ui/player/n14_c6_down2.png','../../ui/player/n14_c6_down3.png','../../ui/player/n14_c6_down4.png','../../ui/player/n14_c6_down5.png','../../ui/player/n14_c6_down6.png',];
    }
    this.n14c7 = function () {
        playerLeft = ['../../ui/player/n14_c7_left1.png','../../ui/player/n14_c7_left2.png','../../ui/player/n14_c7_left3.png','../../ui/player/n14_c7_left4.png','../../ui/player/n14_c7_left5.png','../../ui/player/n14_c7_left6.png',];
        playerUp = ['../../ui/player/n14_c7_up1.png','../../ui/player/n14_c7_up2.png','../../ui/player/n14_c7_up3.png','../../ui/player/n14_c7_up4.png','../../ui/player/n14_c7_up5.png','../../ui/player/n14_c7_up6.png',];
        playerRight = ['../../ui/player/n14_c7_right1.png','../../ui/player/n14_c7_right2.png','../../ui/player/n14_c7_right3.png','../../ui/player/n14_c7_right4.png','../../ui/player/n14_c7_right5.png','../../ui/player/n14_c7_right6.png',];
        playerDown = ['../../ui/player/n14_c7_down1.png','../../ui/player/n14_c7_down2.png','../../ui/player/n14_c7_down3.png','../../ui/player/n14_c7_down4.png','../../ui/player/n14_c7_down5.png','../../ui/player/n14_c7_down6.png',];
    }
    this.n14c8 = function () {
        playerLeft = ['../../ui/player/n14_c8_left1.png','../../ui/player/n14_c8_left2.png','../../ui/player/n14_c8_left3.png','../../ui/player/n14_c8_left4.png','../../ui/player/n14_c8_left5.png','../../ui/player/n14_c8_left6.png',];
        playerUp = ['../../ui/player/n14_c8_up1.png','../../ui/player/n14_c8_up2.png','../../ui/player/n14_c8_up3.png','../../ui/player/n14_c8_up4.png','../../ui/player/n14_c8_up5.png','../../ui/player/n14_c8_up6.png',];
        playerRight = ['../../ui/player/n14_c8_right1.png','../../ui/player/n14_c8_right2.png','../../ui/player/n14_c8_right3.png','../../ui/player/n14_c8_right4.png','../../ui/player/n14_c8_right5.png','../../ui/player/n14_c8_right6.png',];
        playerDown = ['../../ui/player/n14_c8_down1.png','../../ui/player/n14_c8_down2.png','../../ui/player/n14_c8_down3.png','../../ui/player/n14_c8_down4.png','../../ui/player/n14_c8_down5.png','../../ui/player/n14_c8_down6.png',];
    } 

// n15-泰比（序列图）
    this.n15c1 = function () {
        playerLeft = ['../../ui/player/n15_c1_left1.png','../../ui/player/n15_c1_left2.png','../../ui/player/n15_c1_left3.png','../../ui/player/n15_c1_left4.png','../../ui/player/n15_c1_left5.png','../../ui/player/n15_c1_left6.png',];
        playerUp = ['../../ui/player/n15_c1_up1.png','../../ui/player/n15_c1_up2.png','../../ui/player/n15_c1_up3.png','../../ui/player/n15_c1_up4.png','../../ui/player/n15_c1_up5.png','../../ui/player/n15_c1_up6.png',];
        playerRight = ['../../ui/player/n15_c1_right1.png','../../ui/player/n15_c1_right2.png','../../ui/player/n15_c1_right3.png','../../ui/player/n15_c1_right4.png','../../ui/player/n15_c1_right5.png','../../ui/player/n15_c1_right6.png',];
        playerDown = ['../../ui/player/n15_c1_down1.png','../../ui/player/n15_c1_down2.png','../../ui/player/n15_c1_down3.png','../../ui/player/n15_c1_down4.png','../../ui/player/n15_c1_down5.png','../../ui/player/n15_c1_down6.png',];
    }
    this.n15c2 = function () {
        playerLeft = ['../../ui/player/n15_c2_left1.png','../../ui/player/n15_c2_left2.png','../../ui/player/n15_c2_left3.png','../../ui/player/n15_c2_left4.png','../../ui/player/n15_c2_left5.png','../../ui/player/n15_c2_left6.png',];
        playerUp = ['../../ui/player/n15_c2_up1.png','../../ui/player/n15_c2_up2.png','../../ui/player/n15_c2_up3.png','../../ui/player/n15_c2_up4.png','../../ui/player/n15_c2_up5.png','../../ui/player/n15_c2_up6.png',];
        playerRight = ['../../ui/player/n15_c2_right1.png','../../ui/player/n15_c2_right2.png','../../ui/player/n15_c2_right3.png','../../ui/player/n15_c2_right4.png','../../ui/player/n15_c2_right5.png','../../ui/player/n15_c2_right6.png',];
        playerDown = ['../../ui/player/n15_c2_down1.png','../../ui/player/n15_c2_down2.png','../../ui/player/n15_c2_down3.png','../../ui/player/n15_c2_down4.png','../../ui/player/n15_c2_down5.png','../../ui/player/n15_c2_down6.png',];
    }
    this.n15c3 = function () {
        playerLeft = ['../../ui/player/n15_c3_left1.png','../../ui/player/n15_c3_left2.png','../../ui/player/n15_c3_left3.png','../../ui/player/n15_c3_left4.png','../../ui/player/n15_c3_left5.png','../../ui/player/n15_c3_left6.png',];
        playerUp = ['../../ui/player/n15_c3_up1.png','../../ui/player/n15_c3_up2.png','../../ui/player/n15_c3_up3.png','../../ui/player/n15_c3_up4.png','../../ui/player/n15_c3_up5.png','../../ui/player/n15_c3_up6.png',];
        playerRight = ['../../ui/player/n15_c3_right1.png','../../ui/player/n15_c3_right2.png','../../ui/player/n15_c3_right3.png','../../ui/player/n15_c3_right4.png','../../ui/player/n15_c3_right5.png','../../ui/player/n15_c3_right6.png',];
        playerDown = ['../../ui/player/n15_c3_down1.png','../../ui/player/n15_c3_down2.png','../../ui/player/n15_c3_down3.png','../../ui/player/n15_c3_down4.png','../../ui/player/n15_c3_down5.png','../../ui/player/n15_c3_down6.png',];
    }
    this.n15c4 = function () {
        playerLeft = ['../../ui/player/n15_c4_left1.png','../../ui/player/n15_c4_left2.png','../../ui/player/n15_c4_left3.png','../../ui/player/n15_c4_left4.png','../../ui/player/n15_c4_left5.png','../../ui/player/n15_c4_left6.png',];
        playerUp = ['../../ui/player/n15_c4_up1.png','../../ui/player/n15_c4_up2.png','../../ui/player/n15_c4_up3.png','../../ui/player/n15_c4_up4.png','../../ui/player/n15_c4_up5.png','../../ui/player/n15_c4_up6.png',];
        playerRight = ['../../ui/player/n15_c4_right1.png','../../ui/player/n15_c4_right2.png','../../ui/player/n15_c4_right3.png','../../ui/player/n15_c4_right4.png','../../ui/player/n15_c4_right5.png','../../ui/player/n15_c4_right6.png',];
        playerDown = ['../../ui/player/n15_c4_down1.png','../../ui/player/n15_c4_down2.png','../../ui/player/n15_c4_down3.png','../../ui/player/n15_c4_down4.png','../../ui/player/n15_c4_down5.png','../../ui/player/n15_c4_down6.png',];
    }
    this.n15c5 = function () {
        playerLeft = ['../../ui/player/n15_c5_left1.png','../../ui/player/n15_c5_left2.png','../../ui/player/n15_c5_left3.png','../../ui/player/n15_c5_left4.png','../../ui/player/n15_c5_left5.png','../../ui/player/n15_c5_left6.png',];
        playerUp = ['../../ui/player/n15_c5_up1.png','../../ui/player/n15_c5_up2.png','../../ui/player/n15_c5_up3.png','../../ui/player/n15_c5_up4.png','../../ui/player/n15_c5_up5.png','../../ui/player/n15_c5_up6.png',];
        playerRight = ['../../ui/player/n15_c5_right1.png','../../ui/player/n15_c5_right2.png','../../ui/player/n15_c5_right3.png','../../ui/player/n15_c5_right4.png','../../ui/player/n15_c5_right5.png','../../ui/player/n15_c5_right6.png',];
        playerDown = ['../../ui/player/n15_c5_down1.png','../../ui/player/n15_c5_down2.png','../../ui/player/n15_c5_down3.png','../../ui/player/n15_c5_down4.png','../../ui/player/n15_c5_down5.png','../../ui/player/n15_c5_down6.png',];
    }
    this.n15c6 = function () {
        playerLeft = ['../../ui/player/n15_c6_left1.png','../../ui/player/n15_c6_left2.png','../../ui/player/n15_c6_left3.png','../../ui/player/n15_c6_left4.png','../../ui/player/n15_c6_left5.png','../../ui/player/n15_c6_left6.png',];
        playerUp = ['../../ui/player/n15_c6_up1.png','../../ui/player/n15_c6_up2.png','../../ui/player/n15_c6_up3.png','../../ui/player/n15_c6_up4.png','../../ui/player/n15_c6_up5.png','../../ui/player/n15_c6_up6.png',];
        playerRight = ['../../ui/player/n15_c6_right1.png','../../ui/player/n15_c6_right2.png','../../ui/player/n15_c6_right3.png','../../ui/player/n15_c6_right4.png','../../ui/player/n15_c6_right5.png','../../ui/player/n15_c6_right6.png',];
        playerDown = ['../../ui/player/n15_c6_down1.png','../../ui/player/n15_c6_down2.png','../../ui/player/n15_c6_down3.png','../../ui/player/n15_c6_down4.png','../../ui/player/n15_c6_down5.png','../../ui/player/n15_c6_down6.png',];
    }
    this.n15c7 = function () {
        playerLeft = ['../../ui/player/n15_c7_left1.png','../../ui/player/n15_c7_left2.png','../../ui/player/n15_c7_left3.png','../../ui/player/n15_c7_left4.png','../../ui/player/n15_c7_left5.png','../../ui/player/n15_c7_left6.png',];
        playerUp = ['../../ui/player/n15_c7_up1.png','../../ui/player/n15_c7_up2.png','../../ui/player/n15_c7_up3.png','../../ui/player/n15_c7_up4.png','../../ui/player/n15_c7_up5.png','../../ui/player/n15_c7_up6.png',];
        playerRight = ['../../ui/player/n15_c7_right1.png','../../ui/player/n15_c7_right2.png','../../ui/player/n15_c7_right3.png','../../ui/player/n15_c7_right4.png','../../ui/player/n15_c7_right5.png','../../ui/player/n15_c7_right6.png',];
        playerDown = ['../../ui/player/n15_c7_down1.png','../../ui/player/n15_c7_down2.png','../../ui/player/n15_c7_down3.png','../../ui/player/n15_c7_down4.png','../../ui/player/n15_c7_down5.png','../../ui/player/n15_c7_down6.png',];
    }
    this.n15c8 = function () {
        playerLeft = ['../../ui/player/n15_c8_left1.png','../../ui/player/n15_c8_left2.png','../../ui/player/n15_c8_left3.png','../../ui/player/n15_c8_left4.png','../../ui/player/n15_c8_left5.png','../../ui/player/n15_c8_left6.png',];
        playerUp = ['../../ui/player/n15_c8_up1.png','../../ui/player/n15_c8_up2.png','../../ui/player/n15_c8_up3.png','../../ui/player/n15_c8_up4.png','../../ui/player/n15_c8_up5.png','../../ui/player/n15_c8_up6.png',];
        playerRight = ['../../ui/player/n15_c8_right1.png','../../ui/player/n15_c8_right2.png','../../ui/player/n15_c8_right3.png','../../ui/player/n15_c8_right4.png','../../ui/player/n15_c8_right5.png','../../ui/player/n15_c8_right6.png',];
        playerDown = ['../../ui/player/n15_c8_down1.png','../../ui/player/n15_c8_down2.png','../../ui/player/n15_c8_down3.png','../../ui/player/n15_c8_down4.png','../../ui/player/n15_c8_down5.png','../../ui/player/n15_c8_down6.png',];
    } 
    
// v1-可乐（序列图）
    this.v1c1 = function () {
        playerLeft = ['../../ui/player/v1_c1_left1.png','../../ui/player/v1_c1_left2.png','../../ui/player/v1_c1_left3.png','../../ui/player/v1_c1_left4.png','../../ui/player/v1_c1_left5.png','../../ui/player/v1_c1_left6.png',];
        playerUp = ['../../ui/player/v1_c1_up1.png','../../ui/player/v1_c1_up2.png','../../ui/player/v1_c1_up3.png','../../ui/player/v1_c1_up4.png','../../ui/player/v1_c1_up5.png','../../ui/player/v1_c1_up6.png',];
        playerRight = ['../../ui/player/v1_c1_right1.png','../../ui/player/v1_c1_right2.png','../../ui/player/v1_c1_right3.png','../../ui/player/v1_c1_right4.png','../../ui/player/v1_c1_right5.png','../../ui/player/v1_c1_right6.png',];
        playerDown = ['../../ui/player/v1_c1_down1.png','../../ui/player/v1_c1_down2.png','../../ui/player/v1_c1_down3.png','../../ui/player/v1_c1_down4.png','../../ui/player/v1_c1_down5.png','../../ui/player/v1_c1_down6.png',];
    }
    this.v1c2 = function () {
        playerLeft = ['../../ui/player/v1_c2_left1.png','../../ui/player/v1_c2_left2.png','../../ui/player/v1_c2_left3.png','../../ui/player/v1_c2_left4.png','../../ui/player/v1_c2_left5.png','../../ui/player/v1_c2_left6.png',];
        playerUp = ['../../ui/player/v1_c2_up1.png','../../ui/player/v1_c2_up2.png','../../ui/player/v1_c2_up3.png','../../ui/player/v1_c2_up4.png','../../ui/player/v1_c2_up5.png','../../ui/player/v1_c2_up6.png',];
        playerRight = ['../../ui/player/v1_c2_right1.png','../../ui/player/v1_c2_right2.png','../../ui/player/v1_c2_right3.png','../../ui/player/v1_c2_right4.png','../../ui/player/v1_c2_right5.png','../../ui/player/v1_c2_right6.png',];
        playerDown = ['../../ui/player/v1_c2_down1.png','../../ui/player/v1_c2_down2.png','../../ui/player/v1_c2_down3.png','../../ui/player/v1_c2_down4.png','../../ui/player/v1_c2_down5.png','../../ui/player/v1_c2_down6.png',];
    }
    this.v1c3 = function () {
        playerLeft = ['../../ui/player/v1_c3_left1.png','../../ui/player/v1_c3_left2.png','../../ui/player/v1_c3_left3.png','../../ui/player/v1_c3_left4.png','../../ui/player/v1_c3_left5.png','../../ui/player/v1_c3_left6.png',];
        playerUp = ['../../ui/player/v1_c3_up1.png','../../ui/player/v1_c3_up2.png','../../ui/player/v1_c3_up3.png','../../ui/player/v1_c3_up4.png','../../ui/player/v1_c3_up5.png','../../ui/player/v1_c3_up6.png',];
        playerRight = ['../../ui/player/v1_c3_right1.png','../../ui/player/v1_c3_right2.png','../../ui/player/v1_c3_right3.png','../../ui/player/v1_c3_right4.png','../../ui/player/v1_c3_right5.png','../../ui/player/v1_c3_right6.png',];
        playerDown = ['../../ui/player/v1_c3_down1.png','../../ui/player/v1_c3_down2.png','../../ui/player/v1_c3_down3.png','../../ui/player/v1_c3_down4.png','../../ui/player/v1_c3_down5.png','../../ui/player/v1_c3_down6.png',];
    }
    this.v1c4 = function () {
        playerLeft = ['../../ui/player/v1_c4_left1.png','../../ui/player/v1_c4_left2.png','../../ui/player/v1_c4_left3.png','../../ui/player/v1_c4_left4.png','../../ui/player/v1_c4_left5.png','../../ui/player/v1_c4_left6.png',];
        playerUp = ['../../ui/player/v1_c4_up1.png','../../ui/player/v1_c4_up2.png','../../ui/player/v1_c4_up3.png','../../ui/player/v1_c4_up4.png','../../ui/player/v1_c4_up5.png','../../ui/player/v1_c4_up6.png',];
        playerRight = ['../../ui/player/v1_c4_right1.png','../../ui/player/v1_c4_right2.png','../../ui/player/v1_c4_right3.png','../../ui/player/v1_c4_right4.png','../../ui/player/v1_c4_right5.png','../../ui/player/v1_c4_right6.png',];
        playerDown = ['../../ui/player/v1_c4_down1.png','../../ui/player/v1_c4_down2.png','../../ui/player/v1_c4_down3.png','../../ui/player/v1_c4_down4.png','../../ui/player/v1_c4_down5.png','../../ui/player/v1_c4_down6.png',];
    }
    this.v1c5 = function () {
        playerLeft = ['../../ui/player/v1_c5_left1.png','../../ui/player/v1_c5_left2.png','../../ui/player/v1_c5_left3.png','../../ui/player/v1_c5_left4.png','../../ui/player/v1_c5_left5.png','../../ui/player/v1_c5_left6.png',];
        playerUp = ['../../ui/player/v1_c5_up1.png','../../ui/player/v1_c5_up2.png','../../ui/player/v1_c5_up3.png','../../ui/player/v1_c5_up4.png','../../ui/player/v1_c5_up5.png','../../ui/player/v1_c5_up6.png',];
        playerRight = ['../../ui/player/v1_c5_right1.png','../../ui/player/v1_c5_right2.png','../../ui/player/v1_c5_right3.png','../../ui/player/v1_c5_right4.png','../../ui/player/v1_c5_right5.png','../../ui/player/v1_c5_right6.png',];
        playerDown = ['../../ui/player/v1_c5_down1.png','../../ui/player/v1_c5_down2.png','../../ui/player/v1_c5_down3.png','../../ui/player/v1_c5_down4.png','../../ui/player/v1_c5_down5.png','../../ui/player/v1_c5_down6.png',];
    }
    this.v1c6 = function () {
        playerLeft = ['../../ui/player/v1_c6_left1.png','../../ui/player/v1_c6_left2.png','../../ui/player/v1_c6_left3.png','../../ui/player/v1_c6_left4.png','../../ui/player/v1_c6_left5.png','../../ui/player/v1_c6_left6.png',];
        playerUp = ['../../ui/player/v1_c6_up1.png','../../ui/player/v1_c6_up2.png','../../ui/player/v1_c6_up3.png','../../ui/player/v1_c6_up4.png','../../ui/player/v1_c6_up5.png','../../ui/player/v1_c6_up6.png',];
        playerRight = ['../../ui/player/v1_c6_right1.png','../../ui/player/v1_c6_right2.png','../../ui/player/v1_c6_right3.png','../../ui/player/v1_c6_right4.png','../../ui/player/v1_c6_right5.png','../../ui/player/v1_c6_right6.png',];
        playerDown = ['../../ui/player/v1_c6_down1.png','../../ui/player/v1_c6_down2.png','../../ui/player/v1_c6_down3.png','../../ui/player/v1_c6_down4.png','../../ui/player/v1_c6_down5.png','../../ui/player/v1_c6_down6.png',];
    }
    this.v1c7 = function () {
        playerLeft = ['../../ui/player/v1_c7_left1.png','../../ui/player/v1_c7_left2.png','../../ui/player/v1_c7_left3.png','../../ui/player/v1_c7_left4.png','../../ui/player/v1_c7_left5.png','../../ui/player/v1_c7_left6.png',];
        playerUp = ['../../ui/player/v1_c7_up1.png','../../ui/player/v1_c7_up2.png','../../ui/player/v1_c7_up3.png','../../ui/player/v1_c7_up4.png','../../ui/player/v1_c7_up5.png','../../ui/player/v1_c7_up6.png',];
        playerRight = ['../../ui/player/v1_c7_right1.png','../../ui/player/v1_c7_right2.png','../../ui/player/v1_c7_right3.png','../../ui/player/v1_c7_right4.png','../../ui/player/v1_c7_right5.png','../../ui/player/v1_c7_right6.png',];
        playerDown = ['../../ui/player/v1_c7_down1.png','../../ui/player/v1_c7_down2.png','../../ui/player/v1_c7_down3.png','../../ui/player/v1_c7_down4.png','../../ui/player/v1_c7_down5.png','../../ui/player/v1_c7_down6.png',];
    }
    this.v1c8 = function () {
        playerLeft = ['../../ui/player/v1_c8_left1.png','../../ui/player/v1_c8_left2.png','../../ui/player/v1_c8_left3.png','../../ui/player/v1_c8_left4.png','../../ui/player/v1_c8_left5.png','../../ui/player/v1_c8_left6.png',];
        playerUp = ['../../ui/player/v1_c8_up1.png','../../ui/player/v1_c8_up2.png','../../ui/player/v1_c8_up3.png','../../ui/player/v1_c8_up4.png','../../ui/player/v1_c8_up5.png','../../ui/player/v1_c8_up6.png',];
        playerRight = ['../../ui/player/v1_c8_right1.png','../../ui/player/v1_c8_right2.png','../../ui/player/v1_c8_right3.png','../../ui/player/v1_c8_right4.png','../../ui/player/v1_c8_right5.png','../../ui/player/v1_c8_right6.png',];
        playerDown = ['../../ui/player/v1_c8_down1.png','../../ui/player/v1_c8_down2.png','../../ui/player/v1_c8_down3.png','../../ui/player/v1_c8_down4.png','../../ui/player/v1_c8_down5.png','../../ui/player/v1_c8_down6.png',];
    }

// v2-哪吒（序列图）
    this.v2c1 = function () {
        playerLeft = ['../../ui/player/v2_c1_left1.png','../../ui/player/v2_c1_left2.png','../../ui/player/v2_c1_left3.png','../../ui/player/v2_c1_left4.png','../../ui/player/v2_c1_left5.png','../../ui/player/v2_c1_left6.png',];
        playerUp = ['../../ui/player/v2_c1_up1.png','../../ui/player/v2_c1_up2.png','../../ui/player/v2_c1_up3.png','../../ui/player/v2_c1_up4.png','../../ui/player/v2_c1_up5.png','../../ui/player/v2_c1_up6.png',];
        playerRight = ['../../ui/player/v2_c1_right1.png','../../ui/player/v2_c1_right2.png','../../ui/player/v2_c1_right3.png','../../ui/player/v2_c1_right4.png','../../ui/player/v2_c1_right5.png','../../ui/player/v2_c1_right6.png',];
        playerDown = ['../../ui/player/v2_c1_down1.png','../../ui/player/v2_c1_down2.png','../../ui/player/v2_c1_down3.png','../../ui/player/v2_c1_down4.png','../../ui/player/v2_c1_down5.png','../../ui/player/v2_c1_down6.png',];
    }
    this.v2c2 = function () {
        playerLeft = ['../../ui/player/v2_c2_left1.png','../../ui/player/v2_c2_left2.png','../../ui/player/v2_c2_left3.png','../../ui/player/v2_c2_left4.png','../../ui/player/v2_c2_left5.png','../../ui/player/v2_c2_left6.png',];
        playerUp = ['../../ui/player/v2_c2_up1.png','../../ui/player/v2_c2_up2.png','../../ui/player/v2_c2_up3.png','../../ui/player/v2_c2_up4.png','../../ui/player/v2_c2_up5.png','../../ui/player/v2_c2_up6.png',];
        playerRight = ['../../ui/player/v2_c2_right1.png','../../ui/player/v2_c2_right2.png','../../ui/player/v2_c2_right3.png','../../ui/player/v2_c2_right4.png','../../ui/player/v2_c2_right5.png','../../ui/player/v2_c2_right6.png',];
        playerDown = ['../../ui/player/v2_c2_down1.png','../../ui/player/v2_c2_down2.png','../../ui/player/v2_c2_down3.png','../../ui/player/v2_c2_down4.png','../../ui/player/v2_c2_down5.png','../../ui/player/v2_c2_down6.png',];
    }
    this.v2c3 = function () {
        playerLeft = ['../../ui/player/v2_c3_left1.png','../../ui/player/v2_c3_left2.png','../../ui/player/v2_c3_left3.png','../../ui/player/v2_c3_left4.png','../../ui/player/v2_c3_left5.png','../../ui/player/v2_c3_left6.png',];
        playerUp = ['../../ui/player/v2_c3_up1.png','../../ui/player/v2_c3_up2.png','../../ui/player/v2_c3_up3.png','../../ui/player/v2_c3_up4.png','../../ui/player/v2_c3_up5.png','../../ui/player/v2_c3_up6.png',];
        playerRight = ['../../ui/player/v2_c3_right1.png','../../ui/player/v2_c3_right2.png','../../ui/player/v2_c3_right3.png','../../ui/player/v2_c3_right4.png','../../ui/player/v2_c3_right5.png','../../ui/player/v2_c3_right6.png',];
        playerDown = ['../../ui/player/v2_c3_down1.png','../../ui/player/v2_c3_down2.png','../../ui/player/v2_c3_down3.png','../../ui/player/v2_c3_down4.png','../../ui/player/v2_c3_down5.png','../../ui/player/v2_c3_down6.png',];
    }
    this.v2c4 = function () {
        playerLeft = ['../../ui/player/v2_c4_left1.png','../../ui/player/v2_c4_left2.png','../../ui/player/v2_c4_left3.png','../../ui/player/v2_c4_left4.png','../../ui/player/v2_c4_left5.png','../../ui/player/v2_c4_left6.png',];
        playerUp = ['../../ui/player/v2_c4_up1.png','../../ui/player/v2_c4_up2.png','../../ui/player/v2_c4_up3.png','../../ui/player/v2_c4_up4.png','../../ui/player/v2_c4_up5.png','../../ui/player/v2_c4_up6.png',];
        playerRight = ['../../ui/player/v2_c4_right1.png','../../ui/player/v2_c4_right2.png','../../ui/player/v2_c4_right3.png','../../ui/player/v2_c4_right4.png','../../ui/player/v2_c4_right5.png','../../ui/player/v2_c4_right6.png',];
        playerDown = ['../../ui/player/v2_c4_down1.png','../../ui/player/v2_c4_down2.png','../../ui/player/v2_c4_down3.png','../../ui/player/v2_c4_down4.png','../../ui/player/v2_c4_down5.png','../../ui/player/v2_c4_down6.png',];
    }
    this.v2c5 = function () {
        playerLeft = ['../../ui/player/v2_c5_left1.png','../../ui/player/v2_c5_left2.png','../../ui/player/v2_c5_left3.png','../../ui/player/v2_c5_left4.png','../../ui/player/v2_c5_left5.png','../../ui/player/v2_c5_left6.png',];
        playerUp = ['../../ui/player/v2_c5_up1.png','../../ui/player/v2_c5_up2.png','../../ui/player/v2_c5_up3.png','../../ui/player/v2_c5_up4.png','../../ui/player/v2_c5_up5.png','../../ui/player/v2_c5_up6.png',];
        playerRight = ['../../ui/player/v2_c5_right1.png','../../ui/player/v2_c5_right2.png','../../ui/player/v2_c5_right3.png','../../ui/player/v2_c5_right4.png','../../ui/player/v2_c5_right5.png','../../ui/player/v2_c5_right6.png',];
        playerDown = ['../../ui/player/v2_c5_down1.png','../../ui/player/v2_c5_down2.png','../../ui/player/v2_c5_down3.png','../../ui/player/v2_c5_down4.png','../../ui/player/v2_c5_down5.png','../../ui/player/v2_c5_down6.png',];
    }
    this.v2c6 = function () {
        playerLeft = ['../../ui/player/v2_c6_left1.png','../../ui/player/v2_c6_left2.png','../../ui/player/v2_c6_left3.png','../../ui/player/v2_c6_left4.png','../../ui/player/v2_c6_left5.png','../../ui/player/v2_c6_left6.png',];
        playerUp = ['../../ui/player/v2_c6_up1.png','../../ui/player/v2_c6_up2.png','../../ui/player/v2_c6_up3.png','../../ui/player/v2_c6_up4.png','../../ui/player/v2_c6_up5.png','../../ui/player/v2_c6_up6.png',];
        playerRight = ['../../ui/player/v2_c6_right1.png','../../ui/player/v2_c6_right2.png','../../ui/player/v2_c6_right3.png','../../ui/player/v2_c6_right4.png','../../ui/player/v2_c6_right5.png','../../ui/player/v2_c6_right6.png',];
        playerDown = ['../../ui/player/v2_c6_down1.png','../../ui/player/v2_c6_down2.png','../../ui/player/v2_c6_down3.png','../../ui/player/v2_c6_down4.png','../../ui/player/v2_c6_down5.png','../../ui/player/v2_c6_down6.png',];
    }
    this.v2c7 = function () {
        playerLeft = ['../../ui/player/v2_c7_left1.png','../../ui/player/v2_c7_left2.png','../../ui/player/v2_c7_left3.png','../../ui/player/v2_c7_left4.png','../../ui/player/v2_c7_left5.png','../../ui/player/v2_c7_left6.png',];
        playerUp = ['../../ui/player/v2_c7_up1.png','../../ui/player/v2_c7_up2.png','../../ui/player/v2_c7_up3.png','../../ui/player/v2_c7_up4.png','../../ui/player/v2_c7_up5.png','../../ui/player/v2_c7_up6.png',];
        playerRight = ['../../ui/player/v2_c7_right1.png','../../ui/player/v2_c7_right2.png','../../ui/player/v2_c7_right3.png','../../ui/player/v2_c7_right4.png','../../ui/player/v2_c7_right5.png','../../ui/player/v2_c7_right6.png',];
        playerDown = ['../../ui/player/v2_c7_down1.png','../../ui/player/v2_c7_down2.png','../../ui/player/v2_c7_down3.png','../../ui/player/v2_c7_down4.png','../../ui/player/v2_c7_down5.png','../../ui/player/v2_c7_down6.png',];
    }
    this.v2c8 = function () {
        playerW=100;
        playerH=100;
        playerLeft = ['../../ui/player/v2_c8_left1.png','../../ui/player/v2_c8_left2.png','../../ui/player/v2_c8_left3.png','../../ui/player/v2_c8_left4.png','../../ui/player/v2_c8_left5.png','../../ui/player/v2_c8_left6.png',];
        playerUp = ['../../ui/player/v2_c8_up1.png','../../ui/player/v2_c8_up2.png','../../ui/player/v2_c8_up3.png','../../ui/player/v2_c8_up4.png','../../ui/player/v2_c8_up5.png','../../ui/player/v2_c8_up6.png',];
        playerRight = ['../../ui/player/v2_c8_right1.png','../../ui/player/v2_c8_right2.png','../../ui/player/v2_c8_right3.png','../../ui/player/v2_c8_right4.png','../../ui/player/v2_c8_right5.png','../../ui/player/v2_c8_right6.png',];
        playerDown = ['../../ui/player/v2_c8_down1.png','../../ui/player/v2_c8_down2.png','../../ui/player/v2_c8_down3.png','../../ui/player/v2_c8_down4.png','../../ui/player/v2_c8_down5.png','../../ui/player/v2_c8_down6.png',];
    }
 
// v3-乌拉拉（序列图）
    this.v3c1 = function () {
        playerLeft = ['../../ui/player/v3_c1_left1.png','../../ui/player/v3_c1_left2.png','../../ui/player/v3_c1_left3.png','../../ui/player/v3_c1_left4.png','../../ui/player/v3_c1_left5.png','../../ui/player/v3_c1_left6.png',];
        playerUp = ['../../ui/player/v3_c1_up1.png','../../ui/player/v3_c1_up2.png','../../ui/player/v3_c1_up3.png','../../ui/player/v3_c1_up4.png','../../ui/player/v3_c1_up5.png','../../ui/player/v3_c1_up6.png',];
        playerRight = ['../../ui/player/v3_c1_right1.png','../../ui/player/v3_c1_right2.png','../../ui/player/v3_c1_right3.png','../../ui/player/v3_c1_right4.png','../../ui/player/v3_c1_right5.png','../../ui/player/v3_c1_right6.png',];
        playerDown = ['../../ui/player/v3_c1_down1.png','../../ui/player/v3_c1_down2.png','../../ui/player/v3_c1_down3.png','../../ui/player/v3_c1_down4.png','../../ui/player/v3_c1_down5.png','../../ui/player/v3_c1_down6.png',];
    }
    this.v3c2 = function () {
        playerLeft = ['../../ui/player/v3_c2_left1.png','../../ui/player/v3_c2_left2.png','../../ui/player/v3_c2_left3.png','../../ui/player/v3_c2_left4.png','../../ui/player/v3_c2_left5.png','../../ui/player/v3_c2_left6.png',];
        playerUp = ['../../ui/player/v3_c2_up1.png','../../ui/player/v3_c2_up2.png','../../ui/player/v3_c2_up3.png','../../ui/player/v3_c2_up4.png','../../ui/player/v3_c2_up5.png','../../ui/player/v3_c2_up6.png',];
        playerRight = ['../../ui/player/v3_c2_right1.png','../../ui/player/v3_c2_right2.png','../../ui/player/v3_c2_right3.png','../../ui/player/v3_c2_right4.png','../../ui/player/v3_c2_right5.png','../../ui/player/v3_c2_right6.png',];
        playerDown = ['../../ui/player/v3_c2_down1.png','../../ui/player/v3_c2_down2.png','../../ui/player/v3_c2_down3.png','../../ui/player/v3_c2_down4.png','../../ui/player/v3_c2_down5.png','../../ui/player/v3_c2_down6.png',];
    }
    this.v3c3 = function () {
        playerLeft = ['../../ui/player/v3_c3_left1.png','../../ui/player/v3_c3_left2.png','../../ui/player/v3_c3_left3.png','../../ui/player/v3_c3_left4.png','../../ui/player/v3_c3_left5.png','../../ui/player/v3_c3_left6.png',];
        playerUp = ['../../ui/player/v3_c3_up1.png','../../ui/player/v3_c3_up2.png','../../ui/player/v3_c3_up3.png','../../ui/player/v3_c3_up4.png','../../ui/player/v3_c3_up5.png','../../ui/player/v3_c3_up6.png',];
        playerRight = ['../../ui/player/v3_c3_right1.png','../../ui/player/v3_c3_right2.png','../../ui/player/v3_c3_right3.png','../../ui/player/v3_c3_right4.png','../../ui/player/v3_c3_right5.png','../../ui/player/v3_c3_right6.png',];
        playerDown = ['../../ui/player/v3_c3_down1.png','../../ui/player/v3_c3_down2.png','../../ui/player/v3_c3_down3.png','../../ui/player/v3_c3_down4.png','../../ui/player/v3_c3_down5.png','../../ui/player/v3_c3_down6.png',];
    }
    this.v3c4 = function () {
        playerLeft = ['../../ui/player/v3_c4_left1.png','../../ui/player/v3_c4_left2.png','../../ui/player/v3_c4_left3.png','../../ui/player/v3_c4_left4.png','../../ui/player/v3_c4_left5.png','../../ui/player/v3_c4_left6.png',];
        playerUp = ['../../ui/player/v3_c4_up1.png','../../ui/player/v3_c4_up2.png','../../ui/player/v3_c4_up3.png','../../ui/player/v3_c4_up4.png','../../ui/player/v3_c4_up5.png','../../ui/player/v3_c4_up6.png',];
        playerRight = ['../../ui/player/v3_c4_right1.png','../../ui/player/v3_c4_right2.png','../../ui/player/v3_c4_right3.png','../../ui/player/v3_c4_right4.png','../../ui/player/v3_c4_right5.png','../../ui/player/v3_c4_right6.png',];
        playerDown = ['../../ui/player/v3_c4_down1.png','../../ui/player/v3_c4_down2.png','../../ui/player/v3_c4_down3.png','../../ui/player/v3_c4_down4.png','../../ui/player/v3_c4_down5.png','../../ui/player/v3_c4_down6.png',];
    }
    this.v3c5 = function () {
        playerLeft = ['../../ui/player/v3_c5_left1.png','../../ui/player/v3_c5_left2.png','../../ui/player/v3_c5_left3.png','../../ui/player/v3_c5_left4.png','../../ui/player/v3_c5_left5.png','../../ui/player/v3_c5_left6.png',];
        playerUp = ['../../ui/player/v3_c5_up1.png','../../ui/player/v3_c5_up2.png','../../ui/player/v3_c5_up3.png','../../ui/player/v3_c5_up4.png','../../ui/player/v3_c5_up5.png','../../ui/player/v3_c5_up6.png',];
        playerRight = ['../../ui/player/v3_c5_right1.png','../../ui/player/v3_c5_right2.png','../../ui/player/v3_c5_right3.png','../../ui/player/v3_c5_right4.png','../../ui/player/v3_c5_right5.png','../../ui/player/v3_c5_right6.png',];
        playerDown = ['../../ui/player/v3_c5_down1.png','../../ui/player/v3_c5_down2.png','../../ui/player/v3_c5_down3.png','../../ui/player/v3_c5_down4.png','../../ui/player/v3_c5_down5.png','../../ui/player/v3_c5_down6.png',];
    }
    this.v3c6 = function () {
        playerLeft = ['../../ui/player/v3_c6_left1.png','../../ui/player/v3_c6_left2.png','../../ui/player/v3_c6_left3.png','../../ui/player/v3_c6_left4.png','../../ui/player/v3_c6_left5.png','../../ui/player/v3_c6_left6.png',];
        playerUp = ['../../ui/player/v3_c6_up1.png','../../ui/player/v3_c6_up2.png','../../ui/player/v3_c6_up3.png','../../ui/player/v3_c6_up4.png','../../ui/player/v3_c6_up5.png','../../ui/player/v3_c6_up6.png',];
        playerRight = ['../../ui/player/v3_c6_right1.png','../../ui/player/v3_c6_right2.png','../../ui/player/v3_c6_right3.png','../../ui/player/v3_c6_right4.png','../../ui/player/v3_c6_right5.png','../../ui/player/v3_c6_right6.png',];
        playerDown = ['../../ui/player/v3_c6_down1.png','../../ui/player/v3_c6_down2.png','../../ui/player/v3_c6_down3.png','../../ui/player/v3_c6_down4.png','../../ui/player/v3_c6_down5.png','../../ui/player/v3_c6_down6.png',];
    }
    this.v3c7 = function () {
        playerLeft = ['../../ui/player/v3_c7_left1.png','../../ui/player/v3_c7_left2.png','../../ui/player/v3_c7_left3.png','../../ui/player/v3_c7_left4.png','../../ui/player/v3_c7_left5.png','../../ui/player/v3_c7_left6.png',];
        playerUp = ['../../ui/player/v3_c7_up1.png','../../ui/player/v3_c7_up2.png','../../ui/player/v3_c7_up3.png','../../ui/player/v3_c7_up4.png','../../ui/player/v3_c7_up5.png','../../ui/player/v3_c7_up6.png',];
        playerRight = ['../../ui/player/v3_c7_right1.png','../../ui/player/v3_c7_right2.png','../../ui/player/v3_c7_right3.png','../../ui/player/v3_c7_right4.png','../../ui/player/v3_c7_right5.png','../../ui/player/v3_c7_right6.png',];
        playerDown = ['../../ui/player/v3_c7_down1.png','../../ui/player/v3_c7_down2.png','../../ui/player/v3_c7_down3.png','../../ui/player/v3_c7_down4.png','../../ui/player/v3_c7_down5.png','../../ui/player/v3_c7_down6.png',];
    }
    this.v3c8 = function () {
        playerLeft = ['../../ui/player/v3_c8_left1.png','../../ui/player/v3_c8_left2.png','../../ui/player/v3_c8_left3.png','../../ui/player/v3_c8_left4.png','../../ui/player/v3_c8_left5.png','../../ui/player/v3_c8_left6.png',];
        playerUp = ['../../ui/player/v3_c8_up1.png','../../ui/player/v3_c8_up2.png','../../ui/player/v3_c8_up3.png','../../ui/player/v3_c8_up4.png','../../ui/player/v3_c8_up5.png','../../ui/player/v3_c8_up6.png',];
        playerRight = ['../../ui/player/v3_c8_right1.png','../../ui/player/v3_c8_right2.png','../../ui/player/v3_c8_right3.png','../../ui/player/v3_c8_right4.png','../../ui/player/v3_c8_right5.png','../../ui/player/v3_c8_right6.png',];
        playerDown = ['../../ui/player/v3_c8_down1.png','../../ui/player/v3_c8_down2.png','../../ui/player/v3_c8_down3.png','../../ui/player/v3_c8_down4.png','../../ui/player/v3_c8_down5.png','../../ui/player/v3_c8_down6.png',];
    }

// v4-丫丫（序列图）
    this.v4c1 = function () {
        playerLeft = ['../../ui/player/v4_c1_left1.png','../../ui/player/v4_c1_left2.png','../../ui/player/v4_c1_left3.png','../../ui/player/v4_c1_left4.png','../../ui/player/v4_c1_left5.png','../../ui/player/v4_c1_left6.png',];
        playerUp = ['../../ui/player/v4_c1_up1.png','../../ui/player/v4_c1_up2.png','../../ui/player/v4_c1_up3.png','../../ui/player/v4_c1_up4.png','../../ui/player/v4_c1_up5.png','../../ui/player/v4_c1_up6.png',];
        playerRight = ['../../ui/player/v4_c1_right1.png','../../ui/player/v4_c1_right2.png','../../ui/player/v4_c1_right3.png','../../ui/player/v4_c1_right4.png','../../ui/player/v4_c1_right5.png','../../ui/player/v4_c1_right6.png',];
        playerDown = ['../../ui/player/v4_c1_down1.png','../../ui/player/v4_c1_down2.png','../../ui/player/v4_c1_down3.png','../../ui/player/v4_c1_down4.png','../../ui/player/v4_c1_down5.png','../../ui/player/v4_c1_down6.png',];
    }
    this.v4c2 = function () {
        playerLeft = ['../../ui/player/v4_c2_left1.png','../../ui/player/v4_c2_left2.png','../../ui/player/v4_c2_left3.png','../../ui/player/v4_c2_left4.png','../../ui/player/v4_c2_left5.png','../../ui/player/v4_c2_left6.png',];
        playerUp = ['../../ui/player/v4_c2_up1.png','../../ui/player/v4_c2_up2.png','../../ui/player/v4_c2_up3.png','../../ui/player/v4_c2_up4.png','../../ui/player/v4_c2_up5.png','../../ui/player/v4_c2_up6.png',];
        playerRight = ['../../ui/player/v4_c2_right1.png','../../ui/player/v4_c2_right2.png','../../ui/player/v4_c2_right3.png','../../ui/player/v4_c2_right4.png','../../ui/player/v4_c2_right5.png','../../ui/player/v4_c2_right6.png',];
        playerDown = ['../../ui/player/v4_c2_down1.png','../../ui/player/v4_c2_down2.png','../../ui/player/v4_c2_down3.png','../../ui/player/v4_c2_down4.png','../../ui/player/v4_c2_down5.png','../../ui/player/v4_c2_down6.png',];
    }
    this.v4c3 = function () {
        playerLeft = ['../../ui/player/v4_c3_left1.png','../../ui/player/v4_c3_left2.png','../../ui/player/v4_c3_left3.png','../../ui/player/v4_c3_left4.png','../../ui/player/v4_c3_left5.png','../../ui/player/v4_c3_left6.png',];
        playerUp = ['../../ui/player/v4_c3_up1.png','../../ui/player/v4_c3_up2.png','../../ui/player/v4_c3_up3.png','../../ui/player/v4_c3_up4.png','../../ui/player/v4_c3_up5.png','../../ui/player/v4_c3_up6.png',];
        playerRight = ['../../ui/player/v4_c3_right1.png','../../ui/player/v4_c3_right2.png','../../ui/player/v4_c3_right3.png','../../ui/player/v4_c3_right4.png','../../ui/player/v4_c3_right5.png','../../ui/player/v4_c3_right6.png',];
        playerDown = ['../../ui/player/v4_c3_down1.png','../../ui/player/v4_c3_down2.png','../../ui/player/v4_c3_down3.png','../../ui/player/v4_c3_down4.png','../../ui/player/v4_c3_down5.png','../../ui/player/v4_c3_down6.png',];
    }
    this.v4c4 = function () {
        playerLeft = ['../../ui/player/v4_c4_left1.png','../../ui/player/v4_c4_left2.png','../../ui/player/v4_c4_left3.png','../../ui/player/v4_c4_left4.png','../../ui/player/v4_c4_left5.png','../../ui/player/v4_c4_left6.png',];
        playerUp = ['../../ui/player/v4_c4_up1.png','../../ui/player/v4_c4_up2.png','../../ui/player/v4_c4_up3.png','../../ui/player/v4_c4_up4.png','../../ui/player/v4_c4_up5.png','../../ui/player/v4_c4_up6.png',];
        playerRight = ['../../ui/player/v4_c4_right1.png','../../ui/player/v4_c4_right2.png','../../ui/player/v4_c4_right3.png','../../ui/player/v4_c4_right4.png','../../ui/player/v4_c4_right5.png','../../ui/player/v4_c4_right6.png',];
        playerDown = ['../../ui/player/v4_c4_down1.png','../../ui/player/v4_c4_down2.png','../../ui/player/v4_c4_down3.png','../../ui/player/v4_c4_down4.png','../../ui/player/v4_c4_down5.png','../../ui/player/v4_c4_down6.png',];
    }
    this.v4c5 = function () {
        playerLeft = ['../../ui/player/v4_c5_left1.png','../../ui/player/v4_c5_left2.png','../../ui/player/v4_c5_left3.png','../../ui/player/v4_c5_left4.png','../../ui/player/v4_c5_left5.png','../../ui/player/v4_c5_left6.png',];
        playerUp = ['../../ui/player/v4_c5_up1.png','../../ui/player/v4_c5_up2.png','../../ui/player/v4_c5_up3.png','../../ui/player/v4_c5_up4.png','../../ui/player/v4_c5_up5.png','../../ui/player/v4_c5_up6.png',];
        playerRight = ['../../ui/player/v4_c5_right1.png','../../ui/player/v4_c5_right2.png','../../ui/player/v4_c5_right3.png','../../ui/player/v4_c5_right4.png','../../ui/player/v4_c5_right5.png','../../ui/player/v4_c5_right6.png',];
        playerDown = ['../../ui/player/v4_c5_down1.png','../../ui/player/v4_c5_down2.png','../../ui/player/v4_c5_down3.png','../../ui/player/v4_c5_down4.png','../../ui/player/v4_c5_down5.png','../../ui/player/v4_c5_down6.png',];
    }
    this.v4c6 = function () {
        playerLeft = ['../../ui/player/v4_c6_left1.png','../../ui/player/v4_c6_left2.png','../../ui/player/v4_c6_left3.png','../../ui/player/v4_c6_left4.png','../../ui/player/v4_c6_left5.png','../../ui/player/v4_c6_left6.png',];
        playerUp = ['../../ui/player/v4_c6_up1.png','../../ui/player/v4_c6_up2.png','../../ui/player/v4_c6_up3.png','../../ui/player/v4_c6_up4.png','../../ui/player/v4_c6_up5.png','../../ui/player/v4_c6_up6.png',];
        playerRight = ['../../ui/player/v4_c6_right1.png','../../ui/player/v4_c6_right2.png','../../ui/player/v4_c6_right3.png','../../ui/player/v4_c6_right4.png','../../ui/player/v4_c6_right5.png','../../ui/player/v4_c6_right6.png',];
        playerDown = ['../../ui/player/v4_c6_down1.png','../../ui/player/v4_c6_down2.png','../../ui/player/v4_c6_down3.png','../../ui/player/v4_c6_down4.png','../../ui/player/v4_c6_down5.png','../../ui/player/v4_c6_down6.png',];
    }
    this.v4c7 = function () {
        playerLeft = ['../../ui/player/v4_c7_left1.png','../../ui/player/v4_c7_left2.png','../../ui/player/v4_c7_left3.png','../../ui/player/v4_c7_left4.png','../../ui/player/v4_c7_left5.png','../../ui/player/v4_c7_left6.png',];
        playerUp = ['../../ui/player/v4_c7_up1.png','../../ui/player/v4_c7_up2.png','../../ui/player/v4_c7_up3.png','../../ui/player/v4_c7_up4.png','../../ui/player/v4_c7_up5.png','../../ui/player/v4_c7_up6.png',];
        playerRight = ['../../ui/player/v4_c7_right1.png','../../ui/player/v4_c7_right2.png','../../ui/player/v4_c7_right3.png','../../ui/player/v4_c7_right4.png','../../ui/player/v4_c7_right5.png','../../ui/player/v4_c7_right6.png',];
        playerDown = ['../../ui/player/v4_c7_down1.png','../../ui/player/v4_c7_down2.png','../../ui/player/v4_c7_down3.png','../../ui/player/v4_c7_down4.png','../../ui/player/v4_c7_down5.png','../../ui/player/v4_c7_down6.png',];
    }
    this.v4c8 = function () {
        playerLeft = ['../../ui/player/v4_c8_left1.png','../../ui/player/v4_c8_left2.png','../../ui/player/v4_c8_left3.png','../../ui/player/v4_c8_left4.png','../../ui/player/v4_c8_left5.png','../../ui/player/v4_c8_left6.png',];
        playerUp = ['../../ui/player/v4_c8_up1.png','../../ui/player/v4_c8_up2.png','../../ui/player/v4_c8_up3.png','../../ui/player/v4_c8_up4.png','../../ui/player/v4_c8_up5.png','../../ui/player/v4_c8_up6.png',];
        playerRight = ['../../ui/player/v4_c8_right1.png','../../ui/player/v4_c8_right2.png','../../ui/player/v4_c8_right3.png','../../ui/player/v4_c8_right4.png','../../ui/player/v4_c8_right5.png','../../ui/player/v4_c8_right6.png',];
        playerDown = ['../../ui/player/v4_c8_down1.png','../../ui/player/v4_c8_down2.png','../../ui/player/v4_c8_down3.png','../../ui/player/v4_c8_down4.png','../../ui/player/v4_c8_down5.png','../../ui/player/v4_c8_down6.png',];
    }
  
    
// 【判断执行】初始进入第一帧（未选择人物的默认状态）————————————
// n01-随机问号；c1-红色。
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c1"){this.n01c1();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c2"){this.n01c2();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c3"){this.n01c3();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c4"){this.n01c4();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c5"){this.n01c5();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c6"){this.n01c6();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c7"){this.n01c7();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c8"){this.n01c8();}
// n02-毛毛（序列图）
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c1"){this.n02c1();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c2"){this.n02c2();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c3"){this.n02c3();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c4"){this.n02c4();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c5"){this.n02c5();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c6"){this.n02c6();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c7"){this.n02c7();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c8"){this.n02c8();}
// n03-阿莎（序列图）
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c1"){this.n03c1();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c2"){this.n03c2();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c3"){this.n03c3();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c4"){this.n03c4();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c5"){this.n03c5();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c6"){this.n03c6();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c7"){this.n03c7();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c8"){this.n03c8();}
// n04-悟空（序列图）
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c1"){this.n04c1();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c2"){this.n04c2();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c3"){this.n04c3();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c4"){this.n04c4();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c5"){this.n04c5();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c6"){this.n04c6();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c7"){this.n04c7();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c8"){this.n04c8();}
// n05-泰坦（序列图）
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c1"){this.n05c1();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c2"){this.n05c2();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c3"){this.n05c3();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c4"){this.n05c4();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c5"){this.n05c5();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c6"){this.n05c6();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c7"){this.n05c7();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c8"){this.n05c8();}
// n06-小倩（序列图）
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c1"){this.n06c1();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c2"){this.n06c2();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c3"){this.n06c3();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c4"){this.n06c4();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c5"){this.n06c5();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c6"){this.n06c6();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c7"){this.n06c7();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c8"){this.n06c8();}
// n07-春丽（序列图）
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c1"){this.n07c1();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c2"){this.n07c2();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c3"){this.n07c3();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c4"){this.n07c4();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c5"){this.n07c5();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c6"){this.n07c6();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c7"){this.n07c7();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c8"){this.n07c8();}
// n08-波波丽（序列图）
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c1"){this.n08c1();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c2"){this.n08c2();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c3"){this.n08c3();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c4"){this.n08c4();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c5"){this.n08c5();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c6"){this.n08c6();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c7"){this.n08c7();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c8"){this.n08c8();}
// n09-火影（序列图）
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c1"){this.n09c1();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c2"){this.n09c2();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c3"){this.n09c3();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c4"){this.n09c4();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c5"){this.n09c5();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c6"){this.n09c6();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c7"){this.n09c7();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c8"){this.n09c8();}
// n10-玛丽亚（序列图）
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c1"){this.n10c1();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c2"){this.n10c2();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c3"){this.n10c3();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c4"){this.n10c4();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c5"){this.n10c5();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c6"){this.n10c6();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c7"){this.n10c7();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c8"){this.n10c8();}
// n11-海王子（序列图）
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c1"){this.n11c1();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c2"){this.n11c2();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c3"){this.n11c3();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c4"){this.n11c4();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c5"){this.n11c5();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c6"){this.n11c6();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c7"){this.n11c7();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c8"){this.n11c8();}
// n12-伊丹（序列图）
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c1"){this.n12c1();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c2"){this.n12c2();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c3"){this.n12c3();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c4"){this.n12c4();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c5"){this.n12c5();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c6"){this.n12c6();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c7"){this.n12c7();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c8"){this.n12c8();}
// n13-克莉丝（序列图）
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c1"){this.n13c1();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c2"){this.n13c2();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c3"){this.n13c3();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c4"){this.n13c4();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c5"){this.n13c5();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c6"){this.n13c6();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c7"){this.n13c7();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c8"){this.n13c8();}
// n14-多吉（序列图）
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c1"){this.n14c1();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c2"){this.n14c2();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c3"){this.n14c3();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c4"){this.n14c4();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c5"){this.n14c5();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c6"){this.n14c6();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c7"){this.n14c7();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c8"){this.n14c8();}
// n15-泰比（序列图）
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c1"){this.n15c1();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c2"){this.n15c2();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c3"){this.n15c3();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c4"){this.n15c4();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c5"){this.n15c5();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c6"){this.n15c6();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c7"){this.n15c7();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c8"){this.n15c8();}
// v1-可乐（序列图）
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c1"){this.v1c1();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c2"){this.v1c2();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c3"){this.v1c3();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c4"){this.v1c4();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c5"){this.v1c5();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c6"){this.v1c6();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c7"){this.v1c7();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c8"){this.v1c8();}
// v2-哪吒（序列图）
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c1"){this.v2c1();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c2"){this.v2c2();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c3"){this.v2c3();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c4"){this.v2c4();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c5"){this.v2c5();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c6"){this.v2c6();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c7"){this.v2c7();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c8"){this.v2c8();}    
// v3-乌拉拉（序列图）
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c1"){this.v3c1();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c2"){this.v3c2();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c3"){this.v3c3();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c4"){this.v3c4();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c5"){this.v3c5();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c6"){this.v3c6();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c7"){this.v3c7();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c8"){this.v3c8();}
// v4-丫丫（序列图）
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c1"){this.v4c1();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c2"){this.v4c2();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c3"){this.v4c3();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c4"){this.v4c4();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c5"){this.v4c5();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c6"){this.v4c6();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c7"){this.v4c7();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c8"){this.v4c8();}      
    

// 【颜色选择】先点颜色，后点角色。
    // roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
    //     if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c1"){
    //         player.src = "../../ui/player/n1_c1_down1.png";}
    //     if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c1"){
    //         player.src = "../../ui/player/v1_c1_down1.png";}
    //     if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c1"){
    //         player.src = "../../ui/player/v2_c1_down1.png";}
    //     // // 【角色选择】
    //     // icon_n1.onmouseup = function(){icon_n1.style.cursor = "url(../../cursor/dianji_0.png), auto";
    //     //     icon_n1_onmouseup();
    //     //     player.src = "../../ui/player/n1_c1_down1.png";}
    //     // icon_v1.onmouseup = function(){icon_v1.style.cursor = "url(../../cursor/dianji_0.png), auto";
    //     //     icon_v1_onmouseup();
    //     //     player.src = "../../ui/player/v1_c1_down1.png";}
    //     // icon_v2.onmouseup = function(){icon_v2.style.cursor = "url(../../cursor/dianji_0.png), auto";
    //     //     icon_v2_onmouseup();
    //     //     player.src = "../../ui/player/v2_c1_down1.png";}
    // }
    // roleColor_2.onmouseup = function(){
    //     roleColor_2_onmouseup();
    //     if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c2"){
    //         player.src = "../../ui/player/n1_c2_down1.png";
    //         console.log(player.src);}
    //     if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c2"){
    //         player.src = "../../ui/player/v1_c2_down1.png";}
    //     if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c2"){
    //         player.src = "../../ui/player/v2_c2_down1.png";}
        // 【角色选择】
        // icon_n1.onmouseup = function(){icon_n1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        //     icon_n1_onmouseup();
        //     player.src = "../../ui/player/n1_c2_down1.png";}
        // icon_v1.onmouseup = function(){icon_v1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        //     icon_v1_onmouseup();
        //     player.src = "../../ui/player/v1_c2_down1.png";}
        // icon_v2.onmouseup = function(){icon_v2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        //     icon_v2_onmouseup();
        //     player.src = "../../ui/player/v2_c2_down1.png";}
    // }
        
   

    
    
// 【鼠标事件】点击不同人物的图标
// 【角色选择】先点角色，后点颜色。
// n01-随机问号；c1-红色。
    icon_n1.onmouseup = function(){icon_n1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n1_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n01_c1.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n01_c2.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n01_c3.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n01_c4.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n01_c5.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n01_c6.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n01_c7.png";}
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n01_c8.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n01_c1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n01_c2.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n01_c3.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n01_c4.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n01_c5.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n01_c6.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n01_c7.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n01_c8.png";}
    }
// n02-毛毛
    icon_n2.onmouseup = function(){icon_n2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n2_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n02_c1_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n02_c2_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n02_c3_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n02_c4_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n02_c5_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n02_c6_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n02_c7_down1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n02_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n02_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n02_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n02_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n02_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n02_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n02_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n02_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n02_c8_down1.png";}
    }
// n03-阿莎
    icon_n3.onmouseup = function(){icon_n3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n3_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n03_c1_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n03_c2_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n03_c3_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n03_c4_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n03_c5_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n03_c6_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n03_c7_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n03_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n03_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n03_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n03_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n03_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n03_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n03_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n03_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n03_c8_down1.png";}
    }
// n04-悟空
    icon_n4.onmouseup = function(){icon_n4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n4_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n04_c1_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n04_c2_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n04_c3_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n04_c4_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n04_c5_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n04_c6_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n04_c7_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n04_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n04_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n04_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n04_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n04_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n04_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n04_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n04_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n04_c8_down1.png";}
    }
// n05-泰坦
    icon_n5.onmouseup = function(){icon_n5.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n5_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n05_c1_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n05_c2_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n05_c3_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n05_c4_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n05_c5_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n05_c6_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n05_c7_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n05_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n05_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n05_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n05_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n05_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n05_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n05_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n05_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n05_c8_down1.png";}
    }   
// n06-小倩
    icon_n6.onmouseup = function(){icon_n6.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n6_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n06_c1_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n06_c2_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n06_c3_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n06_c4_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n06_c5_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n06_c6_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n06_c7_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n06_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n06_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n06_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n06_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n06_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n06_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n06_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n06_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n06_c8_down1.png";}
    }   
// n07-春丽
    icon_n7.onmouseup = function(){icon_n7.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n7_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n07_c1_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n07_c2_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n07_c3_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n07_c4_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n07_c5_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n07_c6_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n07_c7_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n07_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n07_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n07_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n07_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n07_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n07_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n07_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n07_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n07_c8_down1.png";}
    } 
// n08-波波丽
    icon_n8.onmouseup = function(){icon_n8.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n8_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n08_c1_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n08_c2_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n08_c3_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n08_c4_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n08_c5_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n08_c6_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n08_c7_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n08_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n08_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n08_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n08_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n08_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n08_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n08_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n08_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n08_c8_down1.png";}
    } 
// n09-火影
    icon_n9.onmouseup = function(){icon_n9.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n9_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n09_c1_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n09_c2_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n09_c3_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n09_c4_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n09_c5_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n09_c6_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n09_c7_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n09_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n09_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n09_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n09_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n09_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n09_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n09_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n09_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n09_c8_down1.png";}
    } 
// n10-玛丽亚
    icon_n10.onmouseup = function(){icon_n10.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n10_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n10_c1_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n10_c2_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n10_c3_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n10_c4_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n10_c5_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n10_c6_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n10_c7_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n10_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n10_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n10_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n10_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n10_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n10_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n10_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n10_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n10_c8_down1.png";}
    }
// n11-海王子
    icon_n11.onmouseup = function(){icon_n11.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n11_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n11_c1_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n11_c2_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n11_c3_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n11_c4_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n11_c5_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n11_c6_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n11_c7_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n11_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n11_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n11_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n11_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n11_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n11_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n11_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n11_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n11_c8_down1.png";}
    }
// n12-伊丹
    icon_n12.onmouseup = function(){icon_n12.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n12_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n12_c1_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n12_c2_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n12_c3_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n12_c4_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n12_c5_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n12_c6_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n12_c7_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n12_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n12_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n12_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n12_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n12_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n12_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n12_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n12_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n12_c8_down1.png";}
    }
// n13-克莉丝
    icon_n13.onmouseup = function(){icon_n13.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n13_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n13_c1_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n13_c2_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n13_c3_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n13_c4_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n13_c5_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n13_c6_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n13_c7_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n13_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n13_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n13_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n13_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n13_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n13_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n13_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n13_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n13_c8_down1.png";}
    }
// n14-多吉
    icon_n14.onmouseup = function(){icon_n14.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n14_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n14_c1_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n14_c2_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n14_c3_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n14_c4_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n14_c5_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n14_c6_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n14_c7_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n14_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n14_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n14_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n14_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n14_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n14_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n14_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n14_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n14_c8_down1.png";}
    }
// n15-泰比
    icon_n15.onmouseup = function(){icon_n15.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n15_onmouseup();
        console.log(player);
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n15_c1_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n15_c2_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n15_c3_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n15_c4_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n15_c5_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n15_c6_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n15_c7_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n15_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/n15_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/n15_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/n15_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/n15_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/n15_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/n15_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/n15_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/n15_c8_down1.png";}
    }
// v1-可乐
    icon_v1.onmouseup = function(){icon_v1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v1_onmouseup();
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v1_c1_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v1_c2_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v1_c3_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v1_c4_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v1_c5_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v1_c6_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v1_c7_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v1_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/v1_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/v1_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/v1_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/v1_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/v1_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/v1_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/v1_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/v1_c8_down1.png";}
    }
// v2-可乐
    icon_v2.onmouseup = function(){icon_v2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v2_onmouseup();
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v2_c1_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v2_c2_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v2_c3_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v2_c4_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v2_c5_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v2_c6_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v2_c7_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v2_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/v2_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/v2_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/v2_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/v2_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/v2_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/v2_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/v2_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/v2_c8_down1.png";}
    }
// v3-乌拉拉
    icon_v3.onmouseup = function(){icon_v3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v3_onmouseup();
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v3_c1_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v3_c2_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v3_c3_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v3_c4_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v3_c5_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v3_c6_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v3_c7_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v3_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/v3_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/v3_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/v3_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/v3_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/v3_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/v3_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/v3_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/v3_c8_down1.png";}
    }
// v4-丫丫
    icon_v4.onmouseup = function(){icon_v4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v4_onmouseup();
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v4_c1_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v4_c2_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v4_c3_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v4_c4_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v4_c5_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v4_c6_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v4_c7_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v4_c8_down1.png";}
        // 【颜色选择】
        roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
            player.src = "../../ui/player/v4_c1_down1.png";}
        roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
            player.src = "../../ui/player/v4_c2_down1.png";}
        roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
            player.src = "../../ui/player/v4_c3_down1.png";}
        roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
            player.src = "../../ui/player/v4_c4_down1.png";}
        roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
            player.src = "../../ui/player/v4_c5_down1.png";}
        roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
            player.src = "../../ui/player/v4_c6_down1.png";}
        roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
            player.src = "../../ui/player/v4_c7_down1.png";}
        roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
            player.src = "../../ui/player/v4_c8_down1.png";}
    }

// 【颜色选择】先点颜色，后点角色。    
    roleColor_1.onmouseup = function(){roleColor_1_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n01_c1.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n02_c1_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n03_c1_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n04_c1_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n05_c1_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n08_c1_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n06_c1_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n07_c1_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n08_c1_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n09_c1_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n10_c1_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n11_c1_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n12_c1_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n13_c1_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n14_c1_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/n15_c1_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v1_c1_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v2_c1_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v3_c1_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c1"){
            player.src = "../../ui/player/v4_c1_down1.png";}
    }
    roleColor_2.onmouseup = function(){roleColor_2_onmouseup();
        // console.log(player);
        // player.src = "../../ui/player/v2_c1_down1.png";
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n01_c2.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n02_c2_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n03_c2_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n04_c2_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n05_c2_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n06_c2_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n07_c2_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n08_c2_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n09_c2_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n10_c2_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n11_c2_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n12_c2_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n13_c2_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n14_c2_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/n15_c2_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v1_c2_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v2_c2_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v3_c2_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c2"){
            player.src = "../../ui/player/v4_c2_down1.png";}
    }
    roleColor_3.onmouseup = function(){roleColor_3_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n01_c3.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n02_c3_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n03_c3_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n04_c3_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n05_c3_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n06_c3_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n07_c3_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n08_c3_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n09_c3_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n10_c3_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n11_c3_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n12_c3_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n13_c3_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n14_c3_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/n15_c3_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v1_c3_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v2_c3_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v3_c3_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c3"){
            player.src = "../../ui/player/v4_c3_down1.png";}
    }
    roleColor_4.onmouseup = function(){roleColor_4_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n01_c4.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n02_c4_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n03_c4_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n04_c4_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n05_c4_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n06_c4_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n07_c4_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n08_c4_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n09_c4_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n10_c4_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n11_c4_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n12_c4_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n13_c4_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n14_c4_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/n15_c4_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v1_c4_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v2_c4_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v3_c4_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c4"){
            player.src = "../../ui/player/v4_c4_down1.png";}
    }
    roleColor_5.onmouseup = function(){roleColor_5_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n01_c5.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n02_c5_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n03_c5_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n04_c5_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n05_c5_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n06_c5_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n07_c5_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n08_c5_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n09_c5_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n10_c5_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n11_c5_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n12_c5_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n13_c5_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n14_c5_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/n15_c5_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v1_c5_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v2_c5_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v3_c5_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c5"){
            player.src = "../../ui/player/v4_c5_down1.png";}
    }
    roleColor_6.onmouseup = function(){roleColor_6_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n01_c6.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n02_c6_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n03_c6_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n04_c6_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n05_c6_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n06_c6_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n07_c6_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n08_c6_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n09_c6_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n10_c6_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n11_c6_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n12_c6_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n13_c6_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n14_c6_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/n15_c6_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v1_c6_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v2_c6_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v3_c6_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c6"){
            player.src = "../../ui/player/v4_c6_down1.png";}
    }
    roleColor_7.onmouseup = function(){roleColor_7_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n01_c7.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n02_c7_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n03_c7_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n04_c7_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n05_c7_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n06_c7_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n07_c7_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n08_c7_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n09_c7_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n10_c7_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n11_c7_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n12_c7_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n13_c7_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n14_c7_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/n15_c7_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v1_c7_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v2_c7_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v3_c7_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c7"){
            player.src = "../../ui/player/v4_c7_down1.png";}
    }
    roleColor_8.onmouseup = function(){roleColor_8_onmouseup();
        if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n01_c8.png";}
        if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n02_c8_down1.png";}
        if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n03_c8_down1.png";}
        if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n04_c8_down1.png";}
        if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n05_c8_down1.png";}
        if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n06_c8_down1.png";}
        if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n07_c8_down1.png";}
        if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n08_c8_down1.png";}
        if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n09_c8_down1.png";}
        if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n10_c8_down1.png";}
        if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n11_c8_down1.png";}
        if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n12_c8_down1.png";}
        if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n13_c8_down1.png";}
        if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n14_c8_down1.png";}
        if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/n15_c8_down1.png";}
        if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v1_c8_down1.png";}
        if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v2_c8_down1.png";}
        if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v3_c8_down1.png";}
        if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML == "c8"){
            player.src = "../../ui/player/v4_c8_down1.png";}
    }
    

    
    // 绘制canvas
    var paint;
    //图片的下标
    var index = 0;
  
    // ASCII码表（WSAD空格）
    // var PLAYER_UP = 119;
    // var PLAYER_DOWN = 115;
    // var PLAYER_LEFT = 97;
    // var PLAYER_RIGHT = 100;
    // var PLAYER_FIRE = 32;
    // keyCode码表（↑↓←→空格）
    var PLAYER_UP = 38;
    var PLAYER_DOWN = 40;
    var PLAYER_LEFT = 37;
    var PLAYER_RIGHT = 39;
    var PLAYER_FIRE = 32;

    this.init = function (paint1) {
        paint = paint1;
        player = new Image();
        player.src = playerDown[index];
        // player.src = playerDown;

    }
    
    // JS同时按两键
    var anjianhc = [-1];
    this.anx = function (keyCode) {
        if (keyCode == PLAYER_FIRE) {
            setBoom();
            return;
        }
        if (!anjianhc.includes(keyCode)) {
            anjianhc.unshift(keyCode);
        } 
    }
    this.ans = function (keyCode) {
        if (anjianhc.includes(keyCode)) {
            var findIndexResult = anjianhc.findIndex((item, index) => {
                return item === keyCode;
            });
            anjianhc[findIndexResult] = -1;
            anjianhc = anjianhc.filter((item, index) => {
                    return item != -1;
                });
            // 松开返回第一帧
            // player.src=playerDown[0];
            // console.log(keyCode);
            if(anjianhc.length<=0){
                if(keyCode==37){player.src=playerLeft[0];}
                if(keyCode==38){player.src=playerUp[0];}
                if(keyCode==39){player.src=playerRight[0];}
                if(keyCode==40){player.src=playerDown[0];}
            }
        }
    }
    this.geta = function () {
        return anjianhc[0];
    }
    this.yd = function (keyCode) {
        switch (keyCode) {
            case PLAYER_UP:
                //向上移动
                this.moveUp();
                break;
            case PLAYER_DOWN:
                //向下移动
                this.moveDown();
                break;
            case PLAYER_LEFT:
                //向左移动
                this.moveLeft();
                break;
            case PLAYER_RIGHT:
                //向右移动
                this.moveRight();
                break;
            case PLAYER_FIRE:
                //放置炸弹
                setBoom();
                break;
        }
    }
    
    this.onkeydown = function (keyCode) {
        this.anx(keyCode);
    }
    //键盘事件onkeyup松开（恢复第一帧）
    this.onkeyup = function (keyCode) {
        this.ans(keyCode)    
    }
    
    //向上移动
    this.moveUp = function () {
        //处理图片位移
        playerY = playerY - speed2;
        // if (playerY < 40)
        //     playerY = 40;
        if (playerY < 0)
            playerY = 0;
        player.style.top = playerY + "px";

        //处理图片的动画
        index++;
        // if(index>=4)
        if(index>=6)
            index=0;
        player.src=playerUp[index];
    }

    //向下移动
    this.moveDown = function () {
        playerY = playerY + speed2;
        // if (playerY > 480 - playerH)
        //     playerY = 480 - playerH;
        // 纵向7-1=6*21=126;126+21=147;5*21=105+35=140.
        // if (playerY > 140 - playerH)
        //     playerY = 140 - playerH;
        if (playerY > 630 - playerH)
            playerY = 630 - playerH;
        player.style.top = playerY + "px";

        //处理图片的动画
        index++;
        // if(index>=4)
        if(index>=6)
            index=0;
        player.src=playerDown[index];
        // player.src=playerDown;
    }

    //向左移动
    this.moveLeft = function () {
        playerX = playerX - speed;
        // if (playerX < 40)
        //     playerX = 40;
        if (playerX < 0)
            playerX = 0;
        player.style.left = playerX + "px";

        //处理图片的动画
        index++;
        // if(index>=4)
        if(index>=6)
            index=0;
        player.src=playerLeft[index];
    }

    //向右移动
    this.moveRight = function () {
        playerX = playerX + speed;
        // if (playerX > 640 - playerW)
        //     playerX = 640 - playerW;
        // 横向8-1=7*35=245;245+35=280;280+21=301.
        // if (playerX > 301 - playerW)
        //     playerX = 301 - playerW;
        if (playerX > 1240 - playerW)
            playerX = 1240 - playerW;
        player.style.left = playerX + "px";

        //处理图片的动画
        index++;
        // if(index>=4)
        if(index>=6){index=0;}
        player.src = playerRight[index];
    }

    // 监听放泡
    var setBoom;
    this.setBoomListener=function (call) {
        setBoom=call;
    }

    var MY_NORMAL = 0;
    var MY_BOOM = MY_NORMAL + 1;
    var state = MY_NORMAL;

    // this.collision = function (enemy) {
    //     var isCollision = false;
    //     //console.log(enemy.enemyX,enemy.enemyY);
    //     //检测敌人是否和玩家有碰撞
    //     if (playerX < (enemy.enemyX + enemy.enemyW) &&
    //         (playerX + playerW) > enemy.enemyX &&
    //         (playerY + playerH) > enemy.enemyY &&
    //         (enemy.enemyY + enemy.enemyH) > playerY) {
    //         state = MY_BOOM;
    //         isCollision = true;
    //         return;
    //     }
    //     return isCollision;
    //     //console.log(isCollision);
    // }

    //得到当前的横坐标
    this.getI=function () {
        // var i =Math.floor((playerY+playerH)/40);
        // var i =Math.floor((playerY+playerH)/21);
        var i =Math.floor((playerY+playerH)/100);
        return i;
    }
    
    //得到当前的纵坐标
    this.getJ=function () {
        // var j =Math.floor((playerX+playerH)/40);
        // var j =Math.floor((playerX+playerH)/35);
        var j =Math.floor((playerX+playerH)/100);
        return j;
    }

    //是否能够向左移动
    this.getIsMoveLeft=function () {
        //当前位置的左边
        var j=this.getJ()-1;
        // var buffer =callMap()[this.getI()][j];

        // var left=j*40;
        // var left=j*35;
        var left=j*100;
        // var left=j*21;
        // if(buffer!=1&&playerX<=(left+40)){
        // if(buffer!=1&&playerX<=(left+35)){
        // if(buffer!=1&&playerX<=(left+21)){
        if(buffer!=1&&playerX<=(left+100)){
            return false;
        }else{
            return true;
        }
    }

    //是否能够向右移动
    this.getIsMoveRight=function () {

        //当前位置的右边
        var j=this.getJ()+1;
        // var buffer =callMap()[this.getI()][j];

        // var right=j*40;
        // if(buffer!=1&&(playerX+40)>=right){
        // var right=j*35;
        var right=j*100;
        // var right=j*21;
        // if(buffer!=1&&(playerX+35)>=right){
        // if(buffer!=1&&(playerX+21)>=right){
        if(buffer!=1&&(playerX+100)>=right){
            return false;
        }else{
            return true;
        }
    }

    //是否能够向上移动
    this.getIsMoveUp=function (){
        //当前位置的上边
        var i=this.getI()-1;
        // var buffer =callMap()[i][this.getJ()];

        // var up=i*40;
        // if(buffer!=1&&playerY>=(up+40)){
        // var up=i*40;
        // if(buffer!=1&&playerY>=(up+40)){
        var up=i*100;
        if(buffer!=1&&playerY>=(up+100)){
            return false;
        }else{
            return true;
        }
    }

    //是否能够向下移动
    this.getIsMoveDown=function (){
        //当前位置的下边
        var i=this.getI()+1;
        // var buffer =callMap()[i][this.getJ()];
        // var buffer =callMap()[this.getJ()];

        // var down=i*40;
        // if(buffer!=1&&(playerY+40)>=down){
        // var down=i*21;
        // if(buffer!=1&&(playerY+21)>=down){
        var down=i*100;
        if(buffer!=1&&(playerY+100)>=down){
            return false;
        }else{
            return true;
        }
    }

    this.run = function (paint) {
        
        switch (state) {
            case MY_BOOM:
                this.explosion();
                break;
                
            case MY_NORMAL:

// // 【判断执行】选择不同人物
// n01-随机问号；c1-红色。
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c1"){this.n01c1();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c2"){this.n01c2();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c3"){this.n01c3();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c4"){this.n01c4();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c5"){this.n01c5();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c6"){this.n01c6();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c7"){this.n01c7();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c8"){this.n01c8();}
// n02-毛毛（序列图）
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c1"){this.n02c1();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c2"){this.n02c2();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c3"){this.n02c3();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c4"){this.n02c4();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c5"){this.n02c5();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c6"){this.n02c6();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c7"){this.n02c7();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c8"){this.n02c8();} 
// n03-阿莎（序列图）
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c1"){this.n03c1();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c2"){this.n03c2();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c3"){this.n03c3();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c4"){this.n03c4();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c5"){this.n03c5();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c6"){this.n03c6();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c7"){this.n03c7();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c8"){this.n03c8();}
// n04-悟空（序列图）
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c1"){this.n04c1();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c2"){this.n04c2();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c3"){this.n04c3();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c4"){this.n04c4();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c5"){this.n04c5();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c6"){this.n04c6();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c7"){this.n04c7();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c8"){this.n04c8();}
// n05-泰坦（序列图）
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c1"){this.n05c1();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c2"){this.n05c2();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c3"){this.n05c3();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c4"){this.n05c4();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c5"){this.n05c5();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c6"){this.n05c6();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c7"){this.n05c7();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c8"){this.n05c8();}
// n06-泰坦（序列图）
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c1"){this.n06c1();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c2"){this.n06c2();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c3"){this.n06c3();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c4"){this.n06c4();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c5"){this.n06c5();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c6"){this.n06c6();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c7"){this.n06c7();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c8"){this.n06c8();}
// n07-春丽（序列图）
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c1"){this.n07c1();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c2"){this.n07c2();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c3"){this.n07c3();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c4"){this.n07c4();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c5"){this.n07c5();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c6"){this.n07c6();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c7"){this.n07c7();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c8"){this.n07c8();}
// n08-波波丽（序列图）
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c1"){this.n08c1();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c2"){this.n08c2();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c3"){this.n08c3();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c4"){this.n08c4();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c5"){this.n08c5();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c6"){this.n08c6();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c7"){this.n08c7();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c8"){this.n08c8();}
// n09-火影（序列图）
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c1"){this.n09c1();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c2"){this.n09c2();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c3"){this.n09c3();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c4"){this.n09c4();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c5"){this.n09c5();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c6"){this.n09c6();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c7"){this.n09c7();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c8"){this.n09c8();}    
// n10-玛丽亚（序列图）
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c1"){this.n10c1();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c2"){this.n10c2();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c3"){this.n10c3();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c4"){this.n10c4();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c5"){this.n10c5();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c6"){this.n10c6();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c7"){this.n10c7();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c8"){this.n10c8();}
// n11-海王子（序列图）
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c1"){this.n11c1();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c2"){this.n11c2();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c3"){this.n11c3();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c4"){this.n11c4();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c5"){this.n11c5();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c6"){this.n11c6();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c7"){this.n11c7();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c8"){this.n11c8();}
// n12-伊丹（序列图）
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c1"){this.n12c1();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c2"){this.n12c2();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c3"){this.n12c3();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c4"){this.n12c4();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c5"){this.n12c5();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c6"){this.n12c6();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c7"){this.n12c7();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c8"){this.n12c8();}
// n13-克莉丝（序列图）
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c1"){this.n13c1();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c2"){this.n13c2();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c3"){this.n13c3();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c4"){this.n13c4();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c5"){this.n13c5();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c6"){this.n13c6();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c7"){this.n13c7();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c8"){this.n13c8();}
// n14-多吉（序列图）
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c1"){this.n14c1();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c2"){this.n14c2();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c3"){this.n14c3();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c4"){this.n14c4();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c5"){this.n14c5();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c6"){this.n14c6();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c7"){this.n14c7();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c8"){this.n14c8();}
// n15-泰比（序列图）
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c1"){this.n15c1();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c2"){this.n15c2();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c3"){this.n15c3();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c4"){this.n15c4();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c5"){this.n15c5();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c6"){this.n15c6();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c7"){this.n15c7();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c8"){this.n15c8();}
// v1-可乐（序列图）
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c1"){this.v1c1();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c2"){this.v1c2();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c3"){this.v1c3();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c4"){this.v1c4();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c5"){this.v1c5();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c6"){this.v1c6();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c7"){this.v1c7();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c8"){this.v1c8();}
// v2-哪吒（序列图）
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c1"){this.v2c1();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c2"){this.v2c2();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c3"){this.v2c3();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c4"){this.v2c4();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c5"){this.v2c5();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c6"){this.v2c6();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c7"){this.v2c7();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c8"){this.v2c8();}    
// v3-乌拉拉（序列图）
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c1"){this.v3c1();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c2"){this.v3c2();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c3"){this.v3c3();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c4"){this.v3c4();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c5"){this.v3c5();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c6"){this.v3c6();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c7"){this.v3c7();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c8"){this.v3c8();}
// v4-丫丫（序列图）
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c1"){this.v4c1();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c2"){this.v4c2();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c3"){this.v4c3();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c4"){this.v4c4();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c5"){this.v4c5();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c6"){this.v4c6();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c7"){this.v4c7();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c8"){this.v4c8();} 
    
   
    
                
                // console.log(playerDown);
                // 绘制canvas
                paint.drawImage(player, playerX, playerY, playerW, playerH);
                break;
            
        }
        this.yd(this.geta());
    }

    this.getX=function () {
        return playerX;
    }
    this.getY=function () {
        return playerY;
    }
    this.getW=function () {
        return playerW;
    }
    this.getH=function () {
        return playerH;
    }
    
    // 炸弹
    // var xiabiao = -1;
    // var booms = ['./img/players/play_01.png','./img/players/play_02.png','./img/players/play_03.png','./img/players/play_04.png','./img/players/play_05.png','./img/players/play_06.png','./img/players/play_07.png'];
    // this.explosion = function () {
    //     xiabiao++;
    //     if (xiabiao >= 7) {
    //         //state = MY_NORMAL;
    //         //xiabiao = -1;
    //         // alert("游戏结束！");
    //     } else {
    //         player.src = booms[xiabiao];
    //     }
    // }

    //设置炸弹爆炸状态
    this.setBoom = function () {
        state = MY_BOOM;
    }
    //设置监听
    var callMap;
    this.setMapListener=function (call) {
        callMap=call;
    }
    
    // //玩家是否碰撞到炸弹
    // this.iscollision=function (x,y) {
    //     // var i = Math.floor(y/40);
    //     // var j = Math.floor(x/40);
    //     // var i = Math.floor(y/21);
    //     // var j = Math.floor(x/35);
    //     var i = Math.floor(y/100);
    //     var j = Math.floor(x/100);
    //     var m = this.getX();
    //     var n = this.getY();
    //     console.log("i="+i,"j="+j);
    //     //console.log("m="+m,"n="+n);
    //     // if(((j-4)*40<=m&&m<=(j+5)*40&&n>=i*40&&n<=(i+1)*40)
    //     //     ||((i-4)*40<=m&&m<=(i+5)*40&&n>=j*40&&n<=(j+1)*40)){
    //     //     this.resetBoom();
    //     // }
    //     // if(((j-4)*35<=m&&m<=(j+5)*35&&n>=i*21&&n<=(i+1)*21)
    //     //     ||((i-4)*21<=m&&m<=(i+5)*21&&n>=j*35&&n<=(j+1)*35)){
    //     if(((j-4)*100<=m&&m<=(j+5)*100&&n>=i*100&&n<=(i+1)*100)
    //         ||((i-4)*100<=m&&m<=(i+5)*100&&n>=j*100&&n<=(j+1)*100)){
    //         this.resetBoom();
    //     }
    // }

    // this.resetBoom=function () {
    //     player.src = "";
    //     alert("游戏结束！");
    // }

}
