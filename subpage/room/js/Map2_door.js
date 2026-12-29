
function MapDoor1() {
    // 房门：原始状态；关闭状态
    var map_door1;
    var map_door2;
    var map_door3;
    var map_door4;
    var map_door5;
    var map_door6;
    var map_door7;
    var map_door8;
    var mapDoor1 = "../../../ui/3.0/room/btn_playerUp_0_0.png";
    var mapDoor1_close = "";
    var mapDoor2 = "../../../ui/3.0/room/btn_playerUp_0_0.png";
    var mapDoor2_close = "";
    var mapDoor3 = "../../../ui/3.0/room/btn_playerUp_0_0.png";
    var mapDoor3_close = "";
    var mapDoor4 = "../../../ui/3.0/room/btn_playerUp_0_0.png";
    var mapDoor4_close = "";
    var mapDoor5 = "../../../ui/3.0/room/btn_playerDown_0_0.png";
    var mapDoor5_close = "";
    var mapDoor6 = "../../../ui/3.0/room/btn_playerDown_0_0.png";
    var mapDoor6_close = "";
    var mapDoor7 = "../../../ui/3.0/room/btn_playerDown_0_0.png";
    var mapDoor7_close = "";
    var mapDoor8 = "../../../ui/3.0/room/btn_playerDown_0_0.png";
    var mapDoor8_close = "";
    
    
    // 色带teamColorStrip
    // var colorStrip1 = "../../ui/3.0/room/teamColorStrip_0_0.png";
    
    
    // 绘制canvas
    var paint;

    this.init = function (paint1) {
        paint = paint1;
        // 房门：原始状态；关闭状态
        map_door1 = new Image();
        map_door1.src = mapDoor1;
        map_door1_close = new Image();
        map_door1_close.src = mapDoor1_close;
        map_door2 = new Image();
        map_door2.src = mapDoor2;
        map_door2_close = new Image();
        map_door2_close.src = mapDoor2_close;
        map_door3 = new Image();
        map_door3.src = mapDoor3;
        map_door3_close = new Image();
        map_door3_close.src = mapDoor3_close;
        map_door4 = new Image();
        map_door4.src = mapDoor4;
        map_door4_close = new Image();
        map_door4_close.src = mapDoor4_close;
        map_door5 = new Image();
        map_door5.src = mapDoor5;
        map_door5_close = new Image();
        map_door5_close.src = mapDoor5_close;
        map_door6 = new Image();
        map_door6.src = mapDoor6;
        map_door6_close = new Image();
        map_door6_close.src = mapDoor6_close;
        map_door7 = new Image();
        map_door7.src = mapDoor7;
        map_door7_close = new Image();
        map_door7_close.src = mapDoor7_close;
        map_door8 = new Image();
        map_door8.src = mapDoor8;
        map_door8_close = new Image();
        map_door8_close.src = mapDoor8_close;
        
        // 色带teamColorStrip
        color_strip1 = new Image();
        color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_0.png";
        
        // 房主标识
        master = new Image();
        master.src = "../../ui/3.0/room/img_master.png";
        
        // 等级图标（上叶+下叶）
        player1_levelUp = new Image();
        player1_levelUp.src = "../../ui/3.0/level/tie/t01_0_0.png";
        player1_levelDown = new Image();
        player1_levelDown.src = "../../ui/3.0/level/medal/001_0_0.png";
        
        // 玩家昵称
        player1_name = new Image();
        player1_name.src = "../../ui/3.0/guideBar/player_name/player_name.png";
        // player1_name.filter = "drop-shadow(1.2px 1.2px #000)";
        
        
    }
    
    // 测试
    // console.log(door1.src);
    // this.map_door1_onmouseover = function () {
    //     map_door1.src = '../../ui/3.0/room/btn_playerUp_0_1.png';
    // }
    // door1.onmouseover = function(){
    //     // map_door1.src = '../../ui/3.0/room/btn_playerUp_0_1.png';
    //     this.map_door1_onmouseover();
    // } 
    // door1.onmouseout = function(){
    //     map_door1.src = '../../../ui/3.0/room/btn_playerUp_0_0.png';} 
    // door1.onclick = function(){
    //     map_door1.src = '../../ui/3.0/room/img_roomStop.png';}  
    // if (door_info1.innerHTML=="d1=") {
    //     map_door1.src = '../../ui/3.0/room/btn_playerUp_0_1.png';
    // }
    // 前端点击房门，后端判断开关（关闭x；开启o）
    door1.onclick = function(){
        sound2.play();
        if (door_info1.innerHTML=="d1o" && door_char1.innerHTML=="d1N") {
            // map_door1.src = '../../ui/3.0/room/img_roomStop.png';
            map_door1_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info1.innerHTML="d1x";
        }
        else if (door_info1.innerHTML=="d1x") {
            // map_door1.src = '../../../ui/3.0/room/btn_playerUp_0_0.png';
            map_door1_close.src = '';
            door_info1.innerHTML="d1o";
        }
    }
    door2.onclick = function(){
        sound2.play();
        if (door_info2.innerHTML=="d2o" && door_char2.innerHTML=="d2N") {
            map_door2_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info2.innerHTML="d2x";
        }
        else if (door_info2.innerHTML=="d2x") {
            map_door2_close.src = '';
            door_info2.innerHTML="d2o";
        }
    }
    door3.onclick = function(){
        sound2.play();
        if (door_info3.innerHTML=="d3o" && door_char3.innerHTML=="d3N") {
            map_door3_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info3.innerHTML="d3x";
        }
        else if (door_info3.innerHTML=="d3x") {
            map_door3_close.src = '';
            door_info3.innerHTML="d3o";
        }
    }
    door4.onclick = function(){
        sound2.play();
        if (door_info4.innerHTML=="d4o" && door_char4.innerHTML=="d4N") {
            map_door4_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info4.innerHTML="d4x";
        }
        else if (door_info4.innerHTML=="d4x") {
            map_door4_close.src = '';
            door_info4.innerHTML="d4o";
        }
    }
    door5.onclick = function(){
        sound2.play();
        if (selMode_info12.innerHTML=="竞技" && door_info5.innerHTML=="d5o" && door_char5.innerHTML=="d5N") {
            map_door5_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info5.innerHTML="d5x";
        }
        else if (selMode_info12.innerHTML=="竞技" && door_info5.innerHTML=="d5x") {
            map_door5_close.src = '';
            door_info5.innerHTML="d5o";
        }
        if(selMode_info12.innerHTML=="探险"){
            // alert("无法打开");
            window0.style.display = 'block';window2.style.display = 'block';win_text.style.display = 'block';
            // map_door5_close.src = '../../ui/3.0/room/img_roomStop.png';
            // door_info5.innerHTML="d5x";
            // 房门打开后间隔0.5秒关闭
            // setInterval("map_door5_close.src='../../ui/3.0/room/img_roomStop.png';door_info5.innerHTML='d5x'",500);
        }
    }
    door6.onclick = function(){
        sound2.play();
        if (selMode_info12.innerHTML=="竞技" && door_info6.innerHTML=="d6o" && door_char6.innerHTML=="d6N") {
            map_door6_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info6.innerHTML="d6x";
        }
        else if (selMode_info12.innerHTML=="竞技" && door_info6.innerHTML=="d6x") {
            map_door6_close.src = '';
            door_info6.innerHTML="d6o";
        }
        if(selMode_info12.innerHTML=="探险"){
            window0.style.display = 'block';window2.style.display = 'block';win_text.style.display = 'block';
            // setInterval("map_door6_close.src='../../ui/3.0/room/img_roomStop.png';door_info6.innerHTML='d6x'",500);
        }
    }
    door7.onclick = function(){
        sound2.play();
        if (selMode_info12.innerHTML=="竞技" && door_info7.innerHTML=="d7o" && door_char7.innerHTML=="d7N") {
            map_door7_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info7.innerHTML="d7x";
        }
        else if (selMode_info12.innerHTML=="竞技" && door_info7.innerHTML=="d7x") {
            map_door7_close.src = '';
            door_info7.innerHTML="d7o";
        }
        if(selMode_info12.innerHTML=="探险"){
            // alert("无法打开");
            window0.style.display = 'block';window2.style.display = 'block';win_text.style.display = 'block';
            // setInterval("map_door7_close.src='../../ui/3.0/room/img_roomStop.png';door_info7.innerHTML='d7x'",500);
        }
    }
    door8.onclick = function(){
        sound2.play();
        if (selMode_info12.innerHTML=="竞技" && door_info8.innerHTML=="d8o" && door_char8.innerHTML=="d8N") {
            map_door8_close.src = '../../ui/3.0/room/img_roomStop.png';
            door_info8.innerHTML="d8x";
        }
        else if (selMode_info12.innerHTML=="竞技" && door_info8.innerHTML=="d8x") {
            map_door8_close.src = '';
            door_info8.innerHTML="d8o";
        }
        if(selMode_info12.innerHTML=="探险"){
            // alert("无法打开");
            window0.style.display = 'block';window2.style.display = 'block';win_text.style.display = 'block';
            // setInterval("map_door8_close.src='../../ui/3.0/room/img_roomStop.png';door_info8.innerHTML='d8x'",500);
        }
        
    }
 
    var MY_NORMAL = 0;
    // var MY_BOOM = MY_NORMAL + 1;
    var state = MY_NORMAL;

    this.run = function (paint) {
        
        switch (state) {
            // case MY_BOOM:
            //     this.explosion();
            //     break;
                
            case MY_NORMAL:
                
                
                // 【js判断】色带
                if(role_info_color.innerHTML=="c1"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_0.png";}
                if(role_info_color.innerHTML=="c2"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_1.png";}
                if(role_info_color.innerHTML=="c3"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_2.png";}
                if(role_info_color.innerHTML=="c4"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_3.png";}
                if(role_info_color.innerHTML=="c5"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_4.png";}
                if(role_info_color.innerHTML=="c6"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_5.png";}
                if(role_info_color.innerHTML=="c7"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_6.png";}
                if(role_info_color.innerHTML=="c8"){color_strip1.src = "../../ui/3.0/room/teamColorStrip_0_7.png";}
                
                // 【js判断】聊天室（不显示房门、色带、房主标识、）
                if(selMode_info12.innerHTML=="聊天"){
                    map_door1.src = '../../ui/font/ .png';
                    map_door2.src = '../../ui/font/ .png';
                    map_door3.src = '../../ui/font/ .png';
                    map_door4.src = '../../ui/font/ .png';
                    map_door5.src = '../../ui/font/ .png';
                    map_door6.src = '../../ui/font/ .png';
                    map_door7.src = '../../ui/font/ .png';
                    map_door8.src = '../../ui/font/ .png';
                    // map_door8_close.src = '../../ui/font/ .png';
                    color_strip1.src = '../../ui/font/ .png';
                    master.src = '../../ui/font/ .png';
                    player1_levelUp.src = '../../ui/font/ .png';
                    player1_levelDown.src = '../../ui/font/ .png';
                    player1_name.src = '../../ui/font/ .png';
                } 

                // 绘制canvas（房门）
                // 宽高310*210；左上角（0,-10）
                paint.drawImage(map_door1, 0,-10,310,210);
                paint.drawImage(map_door1_close, 43,30,265,170);
                paint.drawImage(map_door2, 310,-10,310,210);
                paint.drawImage(map_door2_close, 353,30,265,170);
                paint.drawImage(map_door3, 620,-10,310,210);
                paint.drawImage(map_door3_close, 663,30,265,170);
                paint.drawImage(map_door4, 930,-10,310,210);
                paint.drawImage(map_door4_close, 973,30,265,170);
                // 下排第一个的左上角（0,433），中间y跨度443
                paint.drawImage(map_door5, 0,433,310,210);
                paint.drawImage(map_door5_close, 43,448,265,170);
                paint.drawImage(map_door6, 310,433,310,210);
                paint.drawImage(map_door6_close, 353,448,265,170);
                paint.drawImage(map_door7, 620,433,310,210);
                paint.drawImage(map_door7_close, 663,448,265,170);
                paint.drawImage(map_door8, 930,433,310,210);
                paint.drawImage(map_door8_close, 973,448,265,170);
                
                // 色带
                paint.drawImage(color_strip1, 18,0,295,35);
                
                // 房主标识
                paint.drawImage(master, 24,14,80,45);
                
                // 等级图标（上叶+下叶）
                paint.drawImage(player1_levelUp, 101,5,30,10);
                paint.drawImage(player1_levelDown, 101,13,30,18);
                
                // 玩家昵称
                paint.drawImage(player1_name, 140,6,130,22);
                
                
                break;
            
        }
    }
}
