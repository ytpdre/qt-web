
function PlayerDot() {
    //创建玩家
    // var player;
    // 人物下方小圆点
    var player_dot;
    var playerDot = "../Room/img/misc131_stand_0.png";
    //移动速度
    var speed2 = 40;
    var speed = speed2*1.2;
    //玩家的坐标
    // var playerX = 88;
    // var playerY= 60;
    //小圆点的坐标（玩家x+11;y+86）
    // var playerX = 99;
    var playerX = 138;
    var playerY= 146;
    //玩家图片的宽高
    // var playerW = 100;
    // var playerH = 100;
    //小圆点的宽高（玩家w-20;y-70）(左-10;右-10;上-85;下+15)
    var playerW = 80;
    var playerH = 30;
    
    // 【聊天室】名称框、房主标识
    // var player1_name;
    // var master;
    
    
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
        player_dot = new Image();
        player_dot.src = playerDot;
        
        // 【聊天室】名称框、房主标识
        // player1_name = new Image();
        // player1_name.src = "../../ui/3.0/room/master.png";
        // master = new Image();
        // master.src = "../../ui/3.0/room/master.png";
    }
    
    // JS同时按两键
    var anjianhc = [-1];
    this.anx = function (keyCode) {
        if (keyCode == PLAYER_FIRE) {
            // 放置炸弹
            // setBoom();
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
                if(keyCode==37){player_dot.src=playerDot;}
                if(keyCode==38){player_dot.src=playerDot;}
                if(keyCode==39){player_dot.src=playerDot;}
                if(keyCode==40){player_dot.src=playerDot;}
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
            // case PLAYER_FIRE:
            //     //放置炸弹
            //     setBoom();
            //     break;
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
        // if (playerY < 0)
        //     playerY = 0;
        //小圆点的宽高（玩家w-20;y-70）(左+10;右-10;上+85;下+15)玩家0+上85=85
        if (playerY < 85)
            playerY = 85;
        player_dot.style.top = playerY + "px";
        player_dot.src = playerDot;
    }

    //向下移动
    this.moveDown = function () {
        playerY = playerY + speed2;
        // if (playerY > 630 - playerH)
        //     playerY = 630 - playerH;
        //小圆点的宽高（玩家w-20;y-70）(左+10;右-10;上+85;下+15)玩家630+下15=645
        if (playerY > 645 - playerH)
            playerY = 645 - playerH;
        player_dot.style.left = playerY + "px";
        player_dot.src = playerDot;
    }

    //向左移动
    this.moveLeft = function () {
        playerX = playerX - speed;
        // if (playerX < 0)
        //     playerX = 0;
        //小圆点的宽高（玩家w-20;y-70）(左+10;右-10;上+85;下+15)玩家0+左10=10
        if (playerX < 10)
            playerX = 10;
        player_dot.style.left = playerX + "px";
        player_dot.src = playerDot;
    }

    //向右移动
    this.moveRight = function () {
        playerX = playerX + speed;
        if (playerX > 1240 - playerW)
            playerX = 1240 - playerW;
        //小圆点的宽高（玩家w-20;y-70）(左+10;右-10;上+85;下+15)玩家1240-右10=1230
        if (playerX > 1230 - playerW)
            playerX = 1230 - playerW;
        player_dot.style.left = playerX + "px";
        player_dot.src = playerDot;
    }

    // 监听放泡
    // var setBoom;
    // this.setBoomListener=function (call) {
    //     setBoom=call;
    // }

    var MY_NORMAL = 0;
    // var MY_BOOM = MY_NORMAL + 1;
    var state = MY_NORMAL;

    //得到当前的横坐标
    this.getI=function () {
        var i =Math.floor((playerY+playerH)/100);
        return i;
    }
    
    //得到当前的纵坐标
    this.getJ=function () {
        var j =Math.floor((playerX+playerH)/100);
        return j;
    }

    //是否能够向左移动
    this.getIsMoveLeft=function () {
        //当前位置的左边
        var j=this.getJ()-1;
        var left=j*100;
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
        var right=j*100;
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
        var down=i*100;
        if(buffer!=1&&(playerY+100)>=down){
            return false;
        }else{
            return true;
        }
    }

    this.run = function (paint) {
        
        switch (state) {
            // case MY_BOOM:
            //     this.explosion();
            //     break;
                
            case MY_NORMAL:

                // 绘制canvas
                paint.drawImage(player_dot, playerX, playerY, playerW, playerH);
                
                // 【聊天室】名称框、房主标识
                // paint.drawImage(player1_name, 20.10.100.30);
                // paint.drawImage(master, 15,20,50,30);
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

}
