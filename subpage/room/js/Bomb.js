function Bomb() {
    //创建炸弹
    var bomb;
    //炸弹大小
    // var width = 15;
    // var height = 15;
    var width = 75;
    var height = 75;
    // 威力大小
    var width2 = 15;
    var height2 = 15;
    //炸弹的位置
    var bombX;
    var bombY;

    var num=4;

    //爆炸数组
    var blasts=[];
    var bomb2 = ['img/bomb_01.png','img/bomb_02.png', 'img/bomb_03.png', 'img/bomb_04.png'];


    var BOOM_NORMAL=0;
    var BOOM_RUN=BOOM_NORMAL+1;
    var state=BOOM_NORMAL;


    this.init=function (x,y) {
        this.initBoom(x,y);
        this.initblasts(x,y);
    }

    this.initBoom=function (x,y) {
        bombX = x - width / 2;
        bombY= y - height;
        //console.log(bombX,bombY);
        bomb = new Image();
        // 放炮
        bomb.src = "./img/bomb_01.png";
        // bomb.src = "./img/bomb.gif";
        // bomb.src = bomb2[index];
        // setInterval("index++;bomb.src = bomb2[index];", 100); 
        // 放炮静止状态下=4图片
        setInterval(()=>{
        	index++;
        	if(index>=4){index=0;}
        	bomb.src = bomb2[index];
        },500)
        
    }

    this.getX=function () {
        return bombX;
    }

    this.getY=function () {
        return bombY;
    }

    var callBack;
    this.setBoomListener=function (call) {
        callBack=call;
    }

    var time=0;

    var index=0;

    var blastUp=[];
    var blastVertical=[];
    var blastMiddle=[];
    var blastDown=[];
    var blastLeft=[];
    var blastLevel=[];
    var blastRight=[];
    this.initblasts=function (x,y) {
        
        // index=4为爆炸中循环4图

        //最上面的图片
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/up_0"+i+".png";
            blastUp.push(img);
        }

        //最上面到中间之间的图
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/vertical_0"+i+".png";
            blastVertical.push(img);
        }

        //中间的图
        for(let i=4;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/middle_0"+i+".png";
            blastMiddle.push(img);
        }

        //最下面到中间之间的图
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/down_0"+i+".png";
            blastDown.push(img);
        }

        //最左边的图片
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/left_0"+i+".png";
            blastLeft.push(img);
        }

        //水平的图片
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/level_0"+i+".png";
            blastLevel.push(img);
        }

        //最右边的图片
        for(let i=7;i>=1;i--){
            let img = new Image();
            img.src="img/Booms/right_0"+i+".png";
            blastRight.push(img);
        }
    }



    this.run=function (paint,k) {

        switch (state){
            case BOOM_NORMAL:
                time++;
                // if(time>32){
                if(time>30){
                    time=0;
                    state=BOOM_RUN;
                }
                paint.drawImage(bomb, bombX, bombY, width, height);
                break;
            case BOOM_RUN:
                index++;
                if(index>=4){
                    //console.log("销毁炸弹1");
                    callBack(k);
                    state=-1;
                    break;
                }

                //最上面火焰的动画
                paint.drawImage(blastUp[index],bombX,bombY-(num+1)*height2,width,height);

                //最上面火焰到中心点之间竖直的火焰
                for(var i=0;i<num;i++){
                    paint.drawImage(blastVertical[index],bombX,bombY-(i+1)*height2,width,height);
                }
                //中心的火焰
                paint.drawImage(blastMiddle[index],bombX,bombY,width,height);

                //中心到下面的火焰
                for(var i=0;i<num;i++){
                    paint.drawImage(blastVertical[index],bombX,bombY+(i+1)*height2,width,height);
                }

                //最下面的火焰
                paint.drawImage(blastDown[index],bombX,bombY+(i+1)*height2,width,height);


                //最左边的火焰
                paint.drawImage(blastLeft[index],bombX-(num+1)*width2,bombY,width,height);
                //中心到最左边的火焰
                for(var i=0;i<num;i++){
                    paint.drawImage(blastLevel[index],bombX-(i+1)*width2,bombY,width,height);
                }

                //最右边的火焰
                paint.drawImage(blastRight[index],bombX+(num+1)*width2,bombY,width,height);
                //中心到最右边的火焰
                for(var i=0;i<num;i++){
                    paint.drawImage(blastLevel[index],bombX+(i+1)*width2,bombY,width,height);
                }
                break;
        }


    }
}
