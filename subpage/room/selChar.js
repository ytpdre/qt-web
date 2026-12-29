// 【人物角色选择】
// tab：普通角色、VIP角色
    tab_normalChar.onclick = function(){
        sound2.play();
        tab_normalChar.style.display = "none";
        tab_normalChar_sel.style.display = "block";
        tab_vipChar.style.display = "block";
        tab_vipChar_sel.style.display = "none";
        normalChar.style.display = "block";
        vipChar.style.display = "none";
    }
    tab_vipChar.onclick = function(){
        sound2.play();
        tab_normalChar.style.display = "block";
        tab_normalChar_sel.style.display = "none";
        tab_vipChar.style.display = "none";
        tab_vipChar_sel.style.display = "block";
        normalChar.style.display = "none";
        vipChar.style.display = "block";
    }

// 角色面板-左右按钮
    btn_leftRole2.onmouseover = function(){btn_leftRole2.src = "../../ui/3.0/room/btn_leftRole_0_1.png";}
    btn_leftRole2.onmouseout = function(){
        btn_leftRole2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_leftRole2.src = "../../ui/3.0/room/btn_leftRole_0_2.png";}
    btn_leftRole2.onmousedown = function(){
        btn_leftRole2.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_leftRole2.src = "../../ui/3.0/room/btn_leftRole_0_0.png";}
    btn_leftRole2.onmouseup = function(){
        sound2.play();
        btn_leftRole2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_leftRole2.src = "../../ui/3.0/room/btn_leftRole_0_1.png";
        normalChar_p1.style.display = "block";
        normalChar_p2.style.display = "none";
    }
    btn_rightRole2.onmouseover = function(){btn_rightRole2.src = "../../ui/3.0/room/btn_rightRole_0_1.png";}
    btn_rightRole2.onmouseout = function(){
        btn_rightRole2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_rightRole2.src = "../../ui/3.0/room/btn_rightRole_0_2.png";}
    btn_rightRole2.onmousedown = function(){
        btn_rightRole2.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_rightRole2.src = "../../ui/3.0/room/btn_rightRole_0_0.png";}
    btn_rightRole2.onmouseup = function(){
        sound2.play();
        btn_rightRole2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_rightRole2.src = "../../ui/3.0/room/btn_rightRole_0_1.png";
        normalChar_p1.style.display = "none";
        normalChar_p2.style.display = "block";
    }
    btn_leftRole2_2.onmouseover = function(){btn_leftRole2_2.src = "../../ui/3.0/room/btn_leftRole_0_1.png";}
    btn_leftRole2_2.onmouseout = function(){
        btn_leftRole2_2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_leftRole2_2.src = "../../ui/3.0/room/btn_leftRole_0_2.png";}
    btn_leftRole2_2.onmousedown = function(){
        btn_leftRole2_2.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_leftRole2_2.src = "../../ui/3.0/room/btn_leftRole_0_0.png";}
    btn_leftRole2_2.onmouseup = function(){
        sound2.play();
        btn_leftRole2_2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_leftRole2_2.src = "../../ui/3.0/room/btn_leftRole_0_1.png";}
    btn_rightRole2_2.onmouseover = function(){btn_rightRole2_2.src = "../../ui/3.0/room/btn_rightRole_0_1.png";}
    btn_rightRole2_2.onmouseout = function(){
        btn_rightRole2_2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_rightRole2_2.src = "../../ui/3.0/room/btn_rightRole_0_2.png";}
    btn_rightRole2_2.onmousedown = function(){
        btn_rightRole2_2.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_rightRole2_2.src = "../../ui/3.0/room/btn_rightRole_0_0.png";}
    btn_rightRole2_2.onmouseup = function(){
        sound2.play();
        btn_rightRole2_2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_rightRole2_2.src = "../../ui/3.0/room/btn_rightRole_0_1.png";}


// 初始进入-判断人物角色图标的亮起状态
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c1"){
        // icon_selX();roleColorX();
        // icon_n1.style.display = "none";
        // icon_n1_sel.style.display = "block";
        // roleColor_1.style.display = "none";
        // roleColor_1_sel.style.display = "block";}
        icon_n1_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c2"){
        icon_n1_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c3"){
        icon_n1_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c4"){
        icon_n1_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c5"){
        icon_n1_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c6"){
        icon_n1_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c7"){
        icon_n1_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n1" && role_info_color.innerHTML=="c8"){
        icon_n1_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c1"){
        icon_n2_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c2"){
        icon_n2_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c3"){
        icon_n2_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c4"){
        icon_n2_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c5"){
        icon_n2_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c6"){
        icon_n2_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c7"){
        icon_n2_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n2" && role_info_color.innerHTML=="c8"){
        icon_n2_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c1"){
        icon_n3_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c2"){
        icon_n3_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c3"){
        icon_n3_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c4"){
        icon_n3_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c5"){
        icon_n3_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c6"){
        icon_n3_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c7"){
        icon_n3_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n3" && role_info_color.innerHTML=="c8"){
        icon_n3_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c1"){
        icon_n4_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c2"){
        icon_n4_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c3"){
        icon_n4_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c4"){
        icon_n4_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c5"){
        icon_n4_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c6"){
        icon_n4_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c7"){
        icon_n4_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n4" && role_info_color.innerHTML=="c8"){
        icon_n4_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c1"){
        icon_n5_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c2"){
        icon_n5_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c3"){
        icon_n5_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c4"){
        icon_n5_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c5"){
        icon_n5_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c6"){
        icon_n5_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c7"){
        icon_n5_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n5" && role_info_color.innerHTML=="c8"){
        icon_n5_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c1"){
        icon_n6_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c2"){
        icon_n6_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c3"){
        icon_n6_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c4"){
        icon_n6_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c5"){
        icon_n6_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c6"){
        icon_n6_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c7"){
        icon_n6_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n6" && role_info_color.innerHTML=="c8"){
        icon_n6_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c1"){
        icon_n7_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c2"){
        icon_n7_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c3"){
        icon_n7_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c4"){
        icon_n7_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c5"){
        icon_n7_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c6"){
        icon_n7_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c7"){
        icon_n7_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n7" && role_info_color.innerHTML=="c8"){
        icon_n7_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c1"){
        icon_n8_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c2"){
        icon_n8_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c3"){
        icon_n8_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c4"){
        icon_n8_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c5"){
        icon_n8_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c6"){
        icon_n8_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c7"){
        icon_n8_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n8" && role_info_color.innerHTML=="c8"){
        icon_n8_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c1"){
        icon_n8_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c2"){
        icon_n8_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c3"){
        icon_n8_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c4"){
        icon_n8_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c5"){
        icon_n8_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c6"){
        icon_n8_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c7"){
        icon_n8_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n9" && role_info_color.innerHTML=="c8"){
        icon_n8_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c1"){
        icon_n10_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c2"){
        icon_n10_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c3"){
        icon_n10_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c4"){
        icon_n10_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c5"){
        icon_n10_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c6"){
        icon_n10_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c7"){
        icon_n10_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n10" && role_info_color.innerHTML=="c8"){
        icon_n10_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c1"){
        icon_n11_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c2"){
        icon_n11_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c3"){
        icon_n11_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c4"){
        icon_n11_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c5"){
        icon_n11_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c6"){
        icon_n11_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c7"){
        icon_n11_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n11" && role_info_color.innerHTML=="c8"){
        icon_n11_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c1"){
        icon_n12_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c2"){
        icon_n12_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c3"){
        icon_n12_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c4"){
        icon_n12_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c5"){
        icon_n12_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c6"){
        icon_n12_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c7"){
        icon_n12_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n12" && role_info_color.innerHTML=="c8"){
        icon_n12_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c1"){
        icon_n13_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c2"){
        icon_n13_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c3"){
        icon_n13_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c4"){
        icon_n13_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c5"){
        icon_n13_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c6"){
        icon_n13_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c7"){
        icon_n13_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n13" && role_info_color.innerHTML=="c8"){
        icon_n13_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c1"){
        icon_n14_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c2"){
        icon_n14_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c3"){
        icon_n14_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c4"){
        icon_n14_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c5"){
        icon_n14_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c6"){
        icon_n14_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c7"){
        icon_n14_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n14" && role_info_color.innerHTML=="c8"){
        icon_n14_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c1"){
        icon_n15_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c2"){
        icon_n15_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c3"){
        icon_n15_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c4"){
        icon_n15_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c5"){
        icon_n15_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c6"){
        icon_n15_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c7"){
        icon_n15_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="n15" && role_info_color.innerHTML=="c8"){
        icon_n15_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c1"){
        icon_v1_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c2"){
        icon_v1_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c3"){
        icon_v1_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c4"){
        icon_v1_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c5"){
        icon_v1_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c6"){
        icon_v1_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c7"){
        icon_v1_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="v1" && role_info_color.innerHTML=="c8"){
        icon_v1_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c1"){
        icon_v2_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c2"){
        icon_v2_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c3"){
        icon_v2_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c4"){
        icon_v2_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c5"){
        icon_v2_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c6"){
        icon_v2_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c7"){
        icon_v2_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="v2" && role_info_color.innerHTML=="c8"){
        icon_v2_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c1"){
        icon_v3_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c2"){
        icon_v3_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c3"){
        icon_v3_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c4"){
        icon_v3_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c5"){
        icon_v3_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c6"){
        icon_v3_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c7"){
        icon_v3_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="v3" && role_info_color.innerHTML=="c8"){
        icon_v3_onmouseup();roleColor_8_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c1"){
        icon_v4_onmouseup();roleColor_1_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c2"){
        icon_v4_onmouseup();roleColor_2_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c3"){
        icon_v4_onmouseup();roleColor_3_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c4"){
        icon_v4_onmouseup();roleColor_4_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c5"){
        icon_v4_onmouseup();roleColor_5_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c6"){
        icon_v4_onmouseup();roleColor_6_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c7"){
        icon_v4_onmouseup();roleColor_7_onmouseup();}
    if(role_info_char.innerHTML=="v4" && role_info_color.innerHTML=="c8"){
        icon_v4_onmouseup();roleColor_8_onmouseup();}


// 人物角色选择：角色面板-人物图标
// onmouseup属性：可同步至人物操控player.js直接调用
    icon_n1.onmouseover = function(){icon_n1.src = "../../ui/3.0/room/char/icon_random_0_0.png";}
    icon_n1.onmouseout = function(){
        icon_n1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n1.src = "../../ui/3.0/room/char/icon_random_0_1.png";}
    icon_n1.onmousedown = function(){icon_n1.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n1.onmouseup = function(){icon_n1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n1_onmouseup();}
// 【n2-毛毛boy】黄-糖果：初始2-上限6；橙-威力：初始3-上限7；绿-速度：初始5-上限8。
    icon_n2.onmouseover = function(){
        icon_n2.src = "../../ui/3.0/room/char/icon_boy_0_0.png";
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/boy.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_boy.png";
        roleBomb_6.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_7.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";
    }
    icon_n2.onmouseout = function(){
        icon_n2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n2.src = "../../ui/3.0/room/char/icon_boy_0_1.png";
        roleX();
    }
    icon_n2.onmousedown = function(){icon_n2.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n2.onmouseup = function(){icon_n2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n2_onmouseup();}
    icon_n3.onmouseover = function(){icon_n3.src = "../../ui/3.0/room/char/icon_girl_0_0.png";
        // 【阿莎girl】黄：2-6；橙：3-7；绿：5-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/girl.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_girl.png";
        roleBomb_6.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_7.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_n3.onmouseout = function(){
        icon_n3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n3.src = "../../ui/3.0/room/char/icon_girl_0_1.png";
        roleX();}
    icon_n3.onmousedown = function(){icon_n3.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n3.onmouseup = function(){icon_n3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n3_onmouseup();}
    icon_n4.onmouseover = function(){icon_n4.src = "../../ui/3.0/room/char/icon_xwk_0_0.png";
        // 【悟空xwk】黄：2-6；橙：2-8；绿：4-7。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/xwk.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_xwk.png";
        roleBomb_6.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_8.style.display = "block";
        rolePower_2.style.display = "block";
        rolePower_2.style.opacity = "1";
        roleSpeed_7.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_n4.onmouseout = function(){
        icon_n4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n4.src = "../../ui/3.0/room/char/icon_xwk_0_1.png";
        roleX();}
    icon_n4.onmousedown = function(){icon_n4.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n4.onmouseup = function(){icon_n4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n4_onmouseup();}
    icon_n5.onmouseover = function(){icon_n5.src = "../../ui/3.0/room/char/icon_tt_0_0.png";
        // 【泰坦tt】黄：2-6；橙：3-9；绿：4-6。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/tt.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_tt.png";
        roleBomb_6.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_6.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_n5.onmouseout = function(){
        icon_n5.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n5.src = "../../ui/3.0/room/char/icon_tt_0_1.png";
        roleX();}
    icon_n5.onmousedown = function(){icon_n5.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n5.onmouseup = function(){icon_n5.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n5_onmouseup();}
    icon_n6.onmouseover = function(){icon_n6.src = "../../ui/3.0/room/char/icon_xq_0_0.png";
        // 【小倩xq】黄：1-5；橙：2-9；绿：5-7。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/xq.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_xq.png";
        roleBomb_5.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_2.style.display = "block";
        rolePower_2.style.opacity = "1";
        roleSpeed_7.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_n6.onmouseout = function(){
        icon_n6.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n6.src = "../../ui/3.0/room/char/icon_xq_0_1.png";
        roleX();}
    icon_n6.onmousedown = function(){icon_n6.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n6.onmouseup = function(){icon_n6.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n6_onmouseup();}
    icon_n7.onmouseover = function(){icon_n7.src = "../../ui/3.0/room/char/icon_cl_0_0.png";
        // 【春丽cl】黄：1-7；橙：3-9；绿：4-7。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/cl.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_cl.png";
        roleBomb_7.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_7.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_n7.onmouseout = function(){
        icon_n7.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n7.src = "../../ui/3.0/room/char/icon_cl_0_1.png";
        roleX();}
    icon_n7.onmousedown = function(){icon_n7.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n7.onmouseup = function(){icon_n7.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n7_onmouseup();}
    icon_n8.onmouseover = function(){icon_n8.src = "../../ui/3.0/room/char/icon_bbl_0_0.png";
        // 【波波丽bbl】黄：2-7；橙：3-8；绿：3-7。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/bbl.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_bbl.png";
        roleBomb_7.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_8.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_7.style.display = "block";
        roleSpeed_3.style.display = "block";
        roleSpeed_3.style.opacity = "1";}
    icon_n8.onmouseout = function(){
        icon_n8.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n8.src = "../../ui/3.0/room/char/icon_bbl_0_1.png";
        roleX();}
    icon_n8.onmousedown = function(){icon_n8.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n8.onmouseup = function(){icon_n8.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n8_onmouseup();}
    icon_n9.onmouseover = function(){icon_n9.src = "../../ui/3.0/room/char/icon_hy_0_0.png";
        // 【火影hy】黄：1-6；橙：2-7；绿：5-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/hy.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_hy.png";
        roleBomb_6.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_7.style.display = "block";
        rolePower_2.style.display = "block";
        rolePower_2.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_n9.onmouseout = function(){
        icon_n9.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n9.src = "../../ui/3.0/room/char/icon_hy_0_1.png";
        roleX();}
    icon_n9.onmousedown = function(){icon_n9.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n9.onmouseup = function(){icon_n9.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n9_onmouseup();}
    icon_n10.onmouseover = function(){icon_n10.src = "../../ui/3.0/room/char/icon_mly_0_0.png";
        // 【玛丽亚mly】黄：1-8；橙：3-9；绿：3-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/mly.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_mly.png";
        roleBomb_8.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_3.style.display = "block";
        roleSpeed_3.style.opacity = "1";}
    icon_n10.onmouseout = function(){
        icon_n10.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n10.src = "../../ui/3.0/room/char/icon_mly_0_1.png";
        roleX();}
    icon_n10.onmousedown = function(){icon_n10.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n10.onmouseup = function(){icon_n10.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n10_onmouseup();}
    icon_n11.onmouseover = function(){icon_n11.src = "../../ui/3.0/room/char/icon_hwz_0_0.png";
        // 【海王子hwz】黄：1-7；橙：2-6；绿：5-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/hwz.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_hwz.png";
        roleBomb_7.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_6.style.display = "block";
        rolePower_2.style.display = "block";
        rolePower_2.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_n11.onmouseout = function(){
        icon_n11.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n11.src = "../../ui/3.0/room/char/icon_hwz_0_1.png";
        roleX();}
    icon_n11.onmousedown = function(){icon_n11.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n11.onmouseup = function(){icon_n11.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n11_onmouseup();}
    icon_n12.onmouseover = function(){icon_n12.src = "../../ui/3.0/room/char/icon_yd_0_0.png";
        // 【伊丹yd】黄：1-6；橙：1-6；绿：5-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/yd.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_yd.png";
        roleBomb_6.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_6.style.display = "block";
        rolePower_1.style.display = "block";
        rolePower_1.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_n12.onmouseout = function(){
        icon_n12.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n12.src = "../../ui/3.0/room/char/icon_yd_0_1.png";
        roleX();}
    icon_n12.onmousedown = function(){icon_n12.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n12.onmouseup = function(){icon_n12.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n12_onmouseup();}
    icon_n13.onmouseover = function(){icon_n13.src = "../../ui/3.0/room/char/icon_ld_0_0.png";
        // 【克莉丝ld】黄：2-8；橙：1-6；绿：4-7。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/ld.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_ld.png";
        roleBomb_8.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_6.style.display = "block";
        rolePower_1.style.display = "block";
        rolePower_1.style.opacity = "1";
        roleSpeed_7.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_n13.onmouseout = function(){
        icon_n13.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n13.src = "../../ui/3.0/room/char/icon_ld_0_1.png";
        roleX();}
    icon_n13.onmousedown = function(){icon_n13.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n13.onmouseup = function(){icon_n13.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n13_onmouseup();}
    icon_n14.onmouseover = function(){icon_n14.src = "../../ui/3.0/room/char/icon_ge_0_0.png";
        // 【多吉ge】黄：2-6；橙：1-5；绿：4-6。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/ge.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_ge.png";
        roleBomb_6.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_5.style.display = "block";
        rolePower_1.style.display = "block";
        rolePower_1.style.opacity = "1";
        roleSpeed_6.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_n14.onmouseout = function(){
        icon_n14.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n14.src = "../../ui/3.0/room/char/icon_ge_0_1.png";
        roleX();}
    icon_n14.onmousedown = function(){icon_n14.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n14.onmouseup = function(){icon_n14.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n14_onmouseup();}
    icon_n15.onmouseover = function(){icon_n15.src = "../../ui/3.0/room/char/icon_tb_0_0.png";
        // 【泰比tb】黄：2-8；橙：1-5；绿：3-6。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/tb.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_tb.png";
        roleBomb_8.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_5.style.display = "block";
        rolePower_1.style.display = "block";
        rolePower_1.style.opacity = "1";
        roleSpeed_6.style.display = "block";
        roleSpeed_3.style.display = "block";
        roleSpeed_3.style.opacity = "1";}
    icon_n15.onmouseout = function(){
        icon_n15.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n15.src = "../../ui/3.0/room/char/icon_tb_0_1.png";
        roleX();}
    icon_n15.onmousedown = function(){icon_n15.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_n15.onmouseup = function(){icon_n15.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_n15_onmouseup();}
// 【v1-可乐kl】黄：2-8；橙：3-7；绿：4-6。
    icon_v1.onmouseover = function(){icon_v1.src = "../../ui/3.0/room/char/icon_kl_0_0.png";
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/kl.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_kl.png";
        roleBomb_8.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_7.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_6.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_v1.onmouseout = function(){
        icon_v1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v1.src = "../../ui/3.0/room/char/icon_kl_0_1.png";
        roleX();}
    icon_v1.onmousedown = function(){icon_v1.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_v1.onmouseup = function(){icon_v1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v1_onmouseup();}
    icon_v2.onmouseover = function(){icon_v2.src = "../../ui/3.0/room/char/icon_nz_0_0.png";
        // 【哪吒nz】黄：1-7；橙：2-6；绿：5-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/nz.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_nz.png";
        roleBomb_7.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_6.style.display = "block";
        rolePower_2.style.display = "block";
        rolePower_2.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_5.style.display = "block";
        roleSpeed_5.style.opacity = "1";}
    icon_v2.onmouseout = function(){
        icon_v2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v2.src = "../../ui/3.0/room/char/icon_nz_0_1.png";
        roleX();}
    icon_v2.onmousedown = function(){icon_v2.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_v2.onmouseup = function(){icon_v2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v2_onmouseup();}
    icon_v3.onmouseover = function(){icon_v3.src = "../../ui/3.0/room/char/icon_wll_0_0.png";
        // 【乌拉拉wll】黄：2-7；橙：3-9；绿：4-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/wll.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_wll.png";
        roleBomb_7.style.display = "block";
        roleBomb_2.style.display = "block";
        roleBomb_2.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_v3.onmouseout = function(){
        icon_v3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v3.src = "../../ui/3.0/room/char/icon_wll_0_1.png";
        roleX();}
    icon_v3.onmousedown = function(){icon_v3.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_v3.onmouseup = function(){icon_v3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v3_onmouseup();}
    icon_v4.onmouseover = function(){icon_v4.src = "../../ui/3.0/room/char/icon_yy_0_0.png";
        // 【丫丫yy】黄：1-8；橙：3-9；绿：4-8。
        roleX();
        roleAttr.style.display = "block";
        rolePic.style.display = "block";
        rolePic.src = "../../ui/3.0/room/char/yy.png";
        roleName.style.display = "block";
        roleName.src = "../../ui/3.0/room/char/name_yy.png";
        roleBomb_8.style.display = "block";
        roleBomb_1.style.display = "block";
        roleBomb_1.style.opacity = "1";
        rolePower_9.style.display = "block";
        rolePower_3.style.display = "block";
        rolePower_3.style.opacity = "1";
        roleSpeed_8.style.display = "block";
        roleSpeed_4.style.display = "block";
        roleSpeed_4.style.opacity = "1";}
    icon_v4.onmouseout = function(){
        icon_v4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v4.src = "../../ui/3.0/room/char/icon_yy_0_1.png";
        roleX();}
    icon_v4.onmousedown = function(){icon_v4.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    icon_v4.onmouseup = function(){icon_v4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        icon_v4_onmouseup();}
    

// 人物颜色选择
// onmouseup属性：可同步至人物操控player.js直接调用
    roleColor_1.onmouseover = function(){roleColor_1.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_1.onmousedown = function(){roleColor_1.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_1.onmouseup = function(){roleColor_1.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_1_onmouseup();}
    roleColor_2.onmouseover = function(){roleColor_2.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_2.onmousedown = function(){roleColor_2.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_2.onmouseup = function(){roleColor_2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_2_onmouseup();}
    roleColor_3.onmouseover = function(){roleColor_3.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_3.onmousedown = function(){roleColor_3.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_3.onmouseup = function(){roleColor_3.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_3_onmouseup();}
    roleColor_4.onmouseover = function(){roleColor_4.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_4.onmousedown = function(){roleColor_4.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_4.onmouseup = function(){roleColor_4.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_4_onmouseup();}
    roleColor_5.onmouseover = function(){roleColor_5.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_5.onmousedown = function(){roleColor_5.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_5.onmouseup = function(){roleColor_5.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_5_onmouseup();}
    roleColor_6.onmouseover = function(){roleColor_6.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_6.onmousedown = function(){roleColor_6.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_6.onmouseup = function(){roleColor_6.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_6_onmouseup();}
    roleColor_7.onmouseover = function(){roleColor_7.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_7.onmousedown = function(){roleColor_7.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_7.onmouseup = function(){roleColor_7.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_7_onmouseup();}
    roleColor_8.onmouseover = function(){roleColor_8.style.cursor = "url(../../cursor/dianji_0.png), auto";}
    roleColor_8.onmousedown = function(){roleColor_8.style.cursor = "url(../../cursor/dianji_1.png), auto";}
    roleColor_8.onmouseup = function(){roleColor_8.style.cursor = "url(../../cursor/dianji_0.png), auto";
        roleColor_8_onmouseup();}


// 隐藏属性面板：人物大图、属性值、名称。
    function roleX(){
        rolePic.style.display = "none";
        roleAttr.style.display = "none";
        // roleName.style.display = "none";
        roleBomb_10.style.display = "none";
        roleBomb_9.style.display = "none";
        roleBomb_8.style.display = "none";
        roleBomb_7.style.display = "none";
        roleBomb_6.style.display = "none";
        roleBomb_5.style.display = "none";
        roleBomb_4.style.display = "none";
        roleBomb_3.style.display = "none";
        roleBomb_2.style.display = "none";
        roleBomb_1.style.display = "none";
        roleBomb_10.style.opacity = "0.5";
        roleBomb_9.style.opacity = "0.5";
        roleBomb_8.style.opacity = "0.5";
        roleBomb_7.style.opacity = "0.5";
        roleBomb_6.style.opacity = "0.5";
        roleBomb_5.style.opacity = "0.5";
        roleBomb_4.style.opacity = "0.5";
        roleBomb_3.style.opacity = "0.5";
        roleBomb_2.style.opacity = "0.5";
        roleBomb_1.style.opacity = "0.5";
        rolePower_10.style.display = "none";
        rolePower_9.style.display = "none";
        rolePower_8.style.display = "none";
        rolePower_7.style.display = "none";
        rolePower_6.style.display = "none";
        rolePower_5.style.display = "none";
        rolePower_4.style.display = "none";
        rolePower_3.style.display = "none";
        rolePower_2.style.display = "none";
        rolePower_1.style.display = "none";
        rolePower_10.style.opacity = "0.5";
        rolePower_9.style.opacity = "0.5";
        rolePower_8.style.opacity = "0.5";
        rolePower_7.style.opacity = "0.5";
        rolePower_6.style.opacity = "0.5";
        rolePower_5.style.opacity = "0.5";
        rolePower_4.style.opacity = "0.5";
        rolePower_3.style.opacity = "0.5";
        rolePower_2.style.opacity = "0.5";
        rolePower_1.style.opacity = "0.5";
        roleSpeed_10.style.display = "none";
        roleSpeed_9.style.display = "none";
        roleSpeed_8.style.display = "none";
        roleSpeed_7.style.display = "none";
        roleSpeed_6.style.display = "none";
        roleSpeed_5.style.display = "none";
        roleSpeed_4.style.display = "none";
        roleSpeed_3.style.display = "none";
        roleSpeed_2.style.display = "none";
        roleSpeed_1.style.display = "none";
        roleSpeed_10.style.opacity = "0.5";
        roleSpeed_9.style.opacity = "0.5";
        roleSpeed_8.style.opacity = "0.5";
        roleSpeed_7.style.opacity = "0.5";
        roleSpeed_6.style.opacity = "0.5";
        roleSpeed_5.style.opacity = "0.5";
        roleSpeed_4.style.opacity = "0.5";
        roleSpeed_3.style.opacity = "0.5";
        roleSpeed_2.style.opacity = "0.5";
        roleSpeed_1.style.opacity = "0.5";
    }
// 隐藏属性面板：人物大图、属性值、名称。
    function icon_selX(){
        icon_n1.style.display = "block";
        icon_n1_sel.style.display = "none";
        icon_n2.style.display = "block";
        icon_n2_sel.style.display = "none";
        icon_n3.style.display = "block";
        icon_n3_sel.style.display = "none";
        icon_n4.style.display = "block";
        icon_n4_sel.style.display = "none";
        icon_n5.style.display = "block";
        icon_n5_sel.style.display = "none";
        icon_n6.style.display = "block";
        icon_n6_sel.style.display = "none";
        icon_n7.style.display = "block";
        icon_n7_sel.style.display = "none";
        icon_n8.style.display = "block";
        icon_n8_sel.style.display = "none";
        icon_n9.style.display = "block";
        icon_n9_sel.style.display = "none";
        icon_n10.style.display = "block";
        icon_n10_sel.style.display = "none";
        icon_n11.style.display = "block";
        icon_n11_sel.style.display = "none";
        icon_n12.style.display = "block";
        icon_n12_sel.style.display = "none";
        icon_n13.style.display = "block";
        icon_n13_sel.style.display = "none";
        icon_n14.style.display = "block";
        icon_n14_sel.style.display = "none";
        icon_n15.style.display = "block";
        icon_n15_sel.style.display = "none";
        icon_v1.style.display = "block";
        icon_v1_sel.style.display = "none";
        icon_v2.style.display = "block";
        icon_v2_sel.style.display = "none";
        icon_v3.style.display = "block";
        icon_v3_sel.style.display = "none";
        icon_v4.style.display = "block";
        icon_v4_sel.style.display = "none";
    }

// 打开其他颜色的空白状态；隐藏其他颜色的选中状态
    function roleColorX(){
        roleColor_1.style.display = "block";
        roleColor_2.style.display = "block";
        roleColor_3.style.display = "block";
        roleColor_4.style.display = "block";
        roleColor_5.style.display = "block";
        roleColor_6.style.display = "block";
        roleColor_7.style.display = "block";
        roleColor_8.style.display = "block";
        roleColor_1_sel.style.display = "none";
        roleColor_2_sel.style.display = "none";
        roleColor_3_sel.style.display = "none";
        roleColor_4_sel.style.display = "none";
        roleColor_5_sel.style.display = "none";
        roleColor_6_sel.style.display = "none";
        roleColor_7_sel.style.display = "none";
        roleColor_8_sel.style.display = "none";
    }


// 【onmouseup】icon_n1-n15+v1-v4（适用于selChar.js和Player.js）
    function icon_n1_onmouseup(){
        icon_selX();sound2.play();
        icon_n1.style.display = "none";
        icon_n1_sel.style.display = "block";
        role_info_char.innerHTML = "n1";}
    function icon_n2_onmouseup(){
        icon_selX();sound2.play();
        icon_n2.style.display = "none";
        icon_n2_sel.style.display = "block";
        role_info_char.innerHTML = "n2";}
    function icon_n3_onmouseup(){
        icon_selX();sound2.play();
        icon_n3.style.display = "none";
        icon_n3_sel.style.display = "block";
        role_info_char.innerHTML = "n3";}
    function icon_n4_onmouseup(){
        icon_selX();sound2.play();
        icon_n4.style.display = "none";
        icon_n4_sel.style.display = "block";
        role_info_char.innerHTML = "n4";}
    function icon_n5_onmouseup(){
        icon_selX();sound2.play();
        icon_n5.style.display = "none";
        icon_n5_sel.style.display = "block";
        role_info_char.innerHTML = "n5";}
    function icon_n6_onmouseup(){
        icon_selX();sound2.play();
        icon_n6.style.display = "none";
        icon_n6_sel.style.display = "block";
        role_info_char.innerHTML = "n6";}
    function icon_n7_onmouseup(){
        icon_selX();sound2.play();
        icon_n7.style.display = "none";
        icon_n7_sel.style.display = "block";
        role_info_char.innerHTML = "n7";}
    function icon_n8_onmouseup(){
        icon_selX();sound2.play();
        icon_n8.style.display = "none";
        icon_n8_sel.style.display = "block";
        role_info_char.innerHTML = "n8";}
    function icon_n9_onmouseup(){
        icon_selX();sound2.play();
        icon_n9.style.display = "none";
        icon_n9_sel.style.display = "block";
        role_info_char.innerHTML = "n9";}
    function icon_n10_onmouseup(){
        icon_selX();sound2.play();
        icon_n10.style.display = "none";
        icon_n10_sel.style.display = "block";
        role_info_char.innerHTML = "n10";} 
    function icon_n11_onmouseup(){
        icon_selX();sound2.play();
        icon_n11.style.display = "none";
        icon_n11_sel.style.display = "block";
        role_info_char.innerHTML = "n11";}
    function icon_n12_onmouseup(){
        icon_selX();sound2.play();
        icon_n12.style.display = "none";
        icon_n12_sel.style.display = "block";
        role_info_char.innerHTML = "n12";}
    function icon_n13_onmouseup(){
        icon_selX();sound2.play();
        icon_n13.style.display = "none";
        icon_n13_sel.style.display = "block";
        role_info_char.innerHTML = "n13";}
    function icon_n14_onmouseup(){
        icon_selX();sound2.play();
        icon_n14.style.display = "none";
        icon_n14_sel.style.display = "block";
        role_info_char.innerHTML = "n14";}
    function icon_n15_onmouseup(){
        icon_selX();sound2.play();
        icon_n15.style.display = "none";
        icon_n15_sel.style.display = "block";
        role_info_char.innerHTML = "n15";}
    function icon_v1_onmouseup(){
        icon_selX();sound2.play();
        icon_v1.style.display = "none";
        icon_v1_sel.style.display = "block";
        role_info_char.innerHTML = "v1";}
    function icon_v2_onmouseup(){
        icon_selX();sound2.play();
        icon_v2.style.display = "none";
        icon_v2_sel.style.display = "block";
        role_info_char.innerHTML = "v2";}
    function icon_v3_onmouseup(){
        icon_selX();sound2.play();
        icon_v3.style.display = "none";
        icon_v3_sel.style.display = "block";
        role_info_char.innerHTML = "v3";}
    function icon_v4_onmouseup(){
        icon_selX();sound2.play();
        icon_v4.style.display = "none";
        icon_v4_sel.style.display = "block";
        role_info_char.innerHTML = "v4";}  
       
// 【onmouseup】roleColor_1-8（适用于selChar.js和Player.js）
    function roleColor_1_onmouseup(){
        roleColorX();sound2.play();
        roleColor_1.style.display = "none";
        roleColor_1_sel.style.display = "block";
        role_info_color.innerHTML = "c1";}
    function roleColor_2_onmouseup(){
        roleColorX();sound2.play();
        roleColor_2.style.display = "none";
        roleColor_2_sel.style.display = "block";
        role_info_color.innerHTML = "c2";}
    function roleColor_3_onmouseup(){
        roleColorX();sound2.play();
        roleColor_3.style.display = "none";
        roleColor_3_sel.style.display = "block";
        role_info_color.innerHTML = "c3";}
    function roleColor_4_onmouseup(){
        roleColorX();sound2.play();
        roleColor_4.style.display = "none";
        roleColor_4_sel.style.display = "block";
        role_info_color.innerHTML = "c4";}
    function roleColor_5_onmouseup(){
        roleColorX();sound2.play();
        roleColor_5.style.display = "none";
        roleColor_5_sel.style.display = "block";
        role_info_color.innerHTML = "c5";}
    function roleColor_6_onmouseup(){
        roleColorX();sound2.play();
        roleColor_6.style.display = "none";
        roleColor_6_sel.style.display = "block";
        role_info_color.innerHTML = "c6";}
    function roleColor_7_onmouseup(){
        roleColorX();sound2.play();
        roleColor_7.style.display = "none";
        roleColor_7_sel.style.display = "block";
        role_info_color.innerHTML = "c7";}
    function roleColor_8_onmouseup(){
        roleColorX();sound2.play();
        roleColor_8.style.display = "none";
        roleColor_8_sel.style.display = "block";
        role_info_color.innerHTML = "c8";}

   

// 我的背包
    btn_storage.onmouseover = function(){
        btn_storage.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_storage.src = "../../ui/3.0/room/btn_storage_0_2.png";
    }
    btn_storage.onmouseout = function(){
        btn_storage.src = "../../ui/3.0/room/btn_storage_0_3.png";
    }
    btn_storage.onmousedown = function(){
        btn_storage.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_storage.src = "../../ui/3.0/room/btn_storage_0_0.png";
    }
    btn_storage.onmouseup = function(){
        sound2.play();
        btn_storage.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_storage.src = "../../ui/3.0/room/btn_storage_0_2.png";
        // 打开“我的背包”
        roomStorage.style.display = "block";
        btn_storage.style.display = "none";
        btn_storage2.style.display = "block";
    }
    btn_storage2.onmouseover = function(){
        btn_storage2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_storage2.src = "../../ui/3.0/room/btn_storage_0_2.png";
    }
    btn_storage2.onmouseout = function(){
        btn_storage2.src = "../../ui/3.0/room/btn_storage_0_3.png";
    }
    btn_storage2.onmousedown = function(){
        btn_storage2.style.cursor = "url(../../cursor/dianji_1.png), auto";
        btn_storage2.src = "../../ui/3.0/room/btn_storage_0_0.png";
    }
    btn_storage2.onmouseup = function(){
        sound2.play();
        btn_storage2.style.cursor = "url(../../cursor/dianji_0.png), auto";
        btn_storage2.src = "../../ui/3.0/room/btn_storage_0_2.png";
        // 打开“我的背包”
        roomStorage.style.display = "none";
        btn_storage.style.display = "block";
        btn_storage2.style.display = "none";
    }
    storage_btn_left.onmouseover = function(){
        storage_btn_left.style.cursor = "url(../../cursor/dianji_0.png), auto";
        storage_btn_left.src = "../../ui/3.0/common/btn_left_0_2.png";
    }
    storage_btn_left.onmouseout = function(){
        storage_btn_left.src = "../../ui/3.0/common/btn_left_0_3.png";
    }
    storage_btn_left.onmousedown = function(){
        storage_btn_left.style.cursor = "url(../../cursor/dianji_1.png), auto";
        storage_btn_left.src = "../../ui/3.0/common/btn_left_0_0.png";
    }
    storage_btn_left.onmouseup = function(){
        sound2.play();
        storage_btn_left.style.cursor = "url(../../cursor/dianji_0.png), auto";
        storage_btn_left.src = "../../ui/3.0/common/btn_left_0_2.png";
    }
    storage_btn_right.onmouseover = function(){
        storage_btn_right.style.cursor = "url(../../cursor/dianji_0.png), auto";
        storage_btn_right.src = "../../ui/3.0/common/btn_right_0_2.png";
    }
    storage_btn_right.onmouseout = function(){
        storage_btn_right.src = "../../ui/3.0/common/btn_right_0_3.png";
    }
    storage_btn_right.onmousedown = function(){
        storage_btn_right.style.cursor = "url(../../cursor/dianji_1.png), auto";
        storage_btn_right.src = "../../ui/3.0/common/btn_right_0_0.png";
    }
    storage_btn_right.onmouseup = function(){
        sound2.play();
        storage_btn_right.style.cursor = "url(../../cursor/dianji_0.png), auto";
        storage_btn_right.src = "../../ui/3.0/common/btn_right_0_2.png";
    }
    
    
    
    
    
    
    
    
    
    
    