function Cell() {

    //方块的类型
    var type;

    //坐标
    var cellX;
    var cellY;

    //方块
    var cell;

    this.init=function (type1,cellX1,cellY1) {
        cellX=cellX1;
        cellY=cellY1;
        type= type1;
        //console.log(type);
        //console.log(cellX,cellY);
        cell =  new Image();
        switch(type){
            case 0:
                cell.src="./img/wall.png";
                break;
            case 1:
                // cell.src="./img/floor1.png";
                cell.src="./img/floor.png";
                break;
            case 2:
                cell.src="./img/obstacle.png";
                break;
            case 3:
                cell.src="./img/chatBg/chat0_stand.png";
                break;
            // case 4:
            //     cell.src="./img/chatBg/chat1_stand.png";
            //     break;
            // case 30:
            //     cell.src="./img/chatBg/chat0_stand.png";
            //     break;
            // case 31:
            //     cell.src="./img/chatBg/chat1_stand.png";
            //     break;
            
        }
    }





    this.run=function (paint) {
        // paint.drawImage(cell,cellX,cellY,40,40);
        // paint.drawImage(cell,cellX,cellY,35,35);
        // paint.drawImage(cell,cellX,cellY,34.8,20.8);
        // 【单图拼接组合】
        // paint.drawImage(cell,cellX,cellY,139.2,83.2);
        // 【全图】
        if(chatBg_info.innerHTML=="非聊天"){cell.src="./img/bg.png";}
        else if(chatBg_info.innerHTML=="bg0"){cell.src="./img/chatBg/chat0_stand.png";}
        else if(chatBg_info.innerHTML=="bg1"){cell.src="./img/chatBg/chat1_stand.png";}
        else if(chatBg_info.innerHTML=="bg2"){cell.src="./img/chatBg/chat2_stand.png";}
        else if(chatBg_info.innerHTML=="bg3"){cell.src="./img/chatBg/chat3_stand.png";}
        else if(chatBg_info.innerHTML=="bg4"){cell.src="./img/chatBg/chat4_stand.png";}
        else if(chatBg_info.innerHTML=="bg5"){cell.src="./img/chatBg/chat5_stand.png";}
        else if(chatBg_info.innerHTML=="bg6"){cell.src="./img/chatBg/chat6_stand.png";}
        else if(chatBg_info.innerHTML=="bg7"){cell.src="./img/chatBg/chat7_stand.png";}
        else if(chatBg_info.innerHTML=="bg8"){cell.src="./img/chatBg/chat8_stand.png";}
        else if(chatBg_info.innerHTML=="bg9"){cell.src="./img/chatBg/chat9_stand.png";}
        paint.drawImage(cell,cellX,cellY,1245,665);
    }
    
    this.reset=function () {
        cell.src="./img/floor.png";
        //console.log("被销毁3");
    }

}




function Cell_door() {

    //方块的类型
    var type;

    //坐标
    var cellX;
    var cellY;

    //方块
    var cell;

    this.init=function (type1,cellX1,cellY1) {
        cellX=cellX1;
        cellY=cellY1;
        type= type1;
        //console.log(type);
        //console.log(cellX,cellY);
        cell =  new Image();
        switch(type){
            case 0:
                cell.src="./img/wall.png";
                break;
            case 1:
                // cell.src="./img/floor1.png";
                cell.src="./img/floor.png";
                break;
            case 2:
                cell.src="./img/obstacle.png";
                break;
            case 3:
                cell.src="./img/bg.png";
                break;
            // 房门
            case 4:
                cell.src="./img/btn_playerUp_0_0.png";
                break;
        }
    }

    this.run=function (paint) {
        // paint.drawImage(cell,cellX,cellY,40,40);
        // paint.drawImage(cell,cellX,cellY,35,35);
        // paint.drawImage(cell,cellX,cellY,34.8,20.8);
        // 【单图拼接组合】
        // paint.drawImage(cell,cellX,cellY,139.2,83.2);
        // 【全图】
        paint.drawImage(cell,cellX,cellY,80,80);
    }
    
    this.reset=function () {
        cell.src="./img/floor.png";
        //console.log("被销毁3");
    }

}