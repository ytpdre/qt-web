
// 【地图选择器】列表项目（打开下拉列表-单图项目-双图）——————探险无此项目
// 恢复至默认状态：列表项目-无打开——————探险无此项目
// 恢复至默认状态：列表项目-无打开-正常排序——————探险无此项目
// 恢复至默认状态：地图单项未选中
function PVE_map00_sel_none(){
    PVE_map01_1.style.display = "block";
    PVE_map01_1_sel.style.display = "none";
    PVE_map01_2.style.display = "block";
    PVE_map01_2_sel.style.display = "none";
    PVE_map01_3.style.display = "block";
    PVE_map01_3_sel.style.display = "none";
    PVE_map01_4.style.display = "block";
    PVE_map01_4_sel.style.display = "none";
    PVE_map01_5.style.display = "block";
    PVE_map01_5_sel.style.display = "none";
    PVE_map01_6.style.display = "block";
    PVE_map01_6_sel.style.display = "none";
    PVE_map01_7.style.display = "block";
    PVE_map01_7_sel.style.display = "none";
    PVE_map01_8.style.display = "block";
    PVE_map01_8_sel.style.display = "none";
    PVE_map01_9.style.display = "block";
    PVE_map01_9_sel.style.display = "none";
    PVE_map01_10.style.display = "block";
    PVE_map01_10_sel.style.display = "none";
    PVE_map01_11.style.display = "block";
    PVE_map01_11_sel.style.display = "none";
    PVE_map01_12.style.display = "block";
    PVE_map01_12_sel.style.display = "none";
}
// 【地图选择器】列表项目（移动显示模式提示tips）——————探险无此项目
// 【地图选择器】单图项目
    PVE_map01_1.onmousemove = function(){PVE_map01_1.src="../../ui/3.0/map/pve01_0_sel.png";}
    PVE_map01_1.onmouseout = function(){PVE_map01_1.src="../../ui/3.0/map/pve01_0_map1.png";}
    PVE_map01_1.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_1.style.display = "none";
        PVE_map01_1_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve01_0.png";
        PVE_map01_1_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve01_0.png";
            // PVE_map_icon.src="../../ui/3.0/map/bigIcon/rand_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve01_0_name.png";}}
    PVE_map01_1_sel.onmousedown = function(){PVE_map01_1_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_1_sel.onmouseup = function(){PVE_map01_1_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_1_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve01_0.png";
        // PVE_map_icon.src="../../ui/3.0/map/bigIcon/rand_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve01_0_name.png";}
    PVE_map01_2.onmousemove = function(){PVE_map01_2.src="../../ui/3.0/map/pve07_0_sel.png";}
    PVE_map01_2.onmouseout = function(){PVE_map01_2.src="../../ui/3.0/map/pve07_0_map2.png";}
    PVE_map01_2.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_2.style.display = "none";
        PVE_map01_2_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve07_0.png";
        PVE_map01_2_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve07_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve07_0_name.png";}}
    PVE_map01_2_sel.onmousedown = function(){PVE_map01_2_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_2_sel.onmouseup = function(){PVE_map01_2_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_2_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve07_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve07_0_name.png";}
    PVE_map01_3.onmousemove = function(){PVE_map01_3.src="../../ui/3.0/map/pve12_0_sel.png";}
    PVE_map01_3.onmouseout = function(){PVE_map01_3.src="../../ui/3.0/map/pve12_0_map3.png";}
    PVE_map01_3.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_3.style.display = "none";
        PVE_map01_3_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve12_0.png";
        PVE_map01_3_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve12_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve12_0_name.png";}}
    PVE_map01_3_sel.onmousedown = function(){PVE_map01_3_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_3_sel.onmouseup = function(){PVE_map01_3_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_3_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve12_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve12_0_name.png";}
    PVE_map01_4.onmousemove = function(){PVE_map01_4.src="../../ui/3.0/map/pve16_0_sel.png";}
    PVE_map01_4.onmouseout = function(){PVE_map01_4.src="../../ui/3.0/map/pve16_0_map4.png";}
    PVE_map01_4.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_4.style.display = "none";
        PVE_map01_4_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve16_0.png";
        PVE_map01_4_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve16_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve16_0_name.png";}}
    PVE_map01_4_sel.onmousedown = function(){PVE_map01_4_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_4_sel.onmouseup = function(){PVE_map01_4_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_4_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve16_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve16_0_name.png";}
    PVE_map01_5.onmousemove = function(){PVE_map01_5.src="../../ui/3.0/map/pve23_0_sel.png";}
    PVE_map01_5.onmouseout = function(){PVE_map01_5.src="../../ui/3.0/map/pve23_0_map5.png";}
    PVE_map01_5.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_5.style.display = "none";
        PVE_map01_5_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve23_0.png";
        PVE_map01_5_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve23_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve23_0_name.png";}}
    PVE_map01_5_sel.onmousedown = function(){PVE_map01_5_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_5_sel.onmouseup = function(){PVE_map01_5_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_5_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve23_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve23_0_name.png";}
    PVE_map01_6.onmousemove = function(){PVE_map01_6.src="../../ui/3.0/map/pve28_0_sel.png";}
    PVE_map01_6.onmouseout = function(){PVE_map01_6.src="../../ui/3.0/map/pve28_0_map6.png";}
    PVE_map01_6.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_6.style.display = "none";
        PVE_map01_6_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve28_0.png";
        PVE_map01_6_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve28_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve28_0_name.png";}}
    PVE_map01_6_sel.onmousedown = function(){PVE_map01_6_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_6_sel.onmouseup = function(){PVE_map01_6_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_6_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve28_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve28_0_name.png";}
    PVE_map01_7.onmousemove = function(){PVE_map01_7.src="../../ui/3.0/map/pve33_0_sel.png";}
    PVE_map01_7.onmouseout = function(){PVE_map01_7.src="../../ui/3.0/map/pve33_0_map7.png";}
    PVE_map01_7.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_7.style.display = "none";
        PVE_map01_7_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve33_0.png";
        PVE_map01_7_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve33_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve33_0_name.png";}}
    PVE_map01_7_sel.onmousedown = function(){PVE_map01_7_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_7_sel.onmouseup = function(){PVE_map01_7_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_7_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve33_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve33_0_name.png";}
    PVE_map01_8.onmousemove = function(){PVE_map01_8.src="../../ui/3.0/map/pve37_0_sel.png";}
    PVE_map01_8.onmouseout = function(){PVE_map01_8.src="../../ui/3.0/map/pve37_0_map8.png";}
    PVE_map01_8.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_8.style.display = "none";
        PVE_map01_8_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve37_0.png";
        PVE_map01_8_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve37_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve37_0_name.png";}}
    PVE_map01_8_sel.onmousedown = function(){PVE_map01_8_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_8_sel.onmouseup = function(){PVE_map01_8_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_8_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve37_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve37_0_name.png";}
    PVE_map01_9.onmousemove = function(){PVE_map01_9.src="../../ui/3.0/map/pve40_0_sel.png";}
    PVE_map01_9.onmouseout = function(){PVE_map01_9.src="../../ui/3.0/map/pve40_0_map9.png";}
    PVE_map01_9.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_9.style.display = "none";
        PVE_map01_9_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve40_0.png";
        PVE_map01_9_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve40_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve40_0_name.png";}}
    PVE_map01_9_sel.onmousedown = function(){PVE_map01_9_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_9_sel.onmouseup = function(){PVE_map01_9_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_9_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve40_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve40_0_name.png";}
    PVE_map01_10.onmousemove = function(){PVE_map01_10.src="../../ui/3.0/map/pve43_0_sel.png";}
    PVE_map01_10.onmouseout = function(){PVE_map01_10.src="../../ui/3.0/map/pve43_0_map10.png";}
    PVE_map01_10.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_10.style.display = "none";
        PVE_map01_10_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve43_0.png";
        PVE_map01_10_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve43_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve43_0_name.png";}}
    PVE_map01_10_sel.onmousedown = function(){PVE_map01_10_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_10_sel.onmouseup = function(){PVE_map01_10_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_10_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve43_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve43_0_name.png";}
    PVE_map01_11.onmousemove = function(){PVE_map01_11.src="../../ui/3.0/map/pve46_0_sel.png";}
    PVE_map01_11.onmouseout = function(){PVE_map01_11.src="../../ui/3.0/map/pve46_0_map11.png";}
    PVE_map01_11.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_11.style.display = "none";
        PVE_map01_11_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve46_0.png";
        PVE_map01_11_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve46_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve46_0_name.png";}}
    PVE_map01_11_sel.onmousedown = function(){PVE_map01_11_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_11_sel.onmouseup = function(){PVE_map01_11_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_11_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve46_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve46_0_name.png";}
    PVE_map01_12.onmousemove = function(){PVE_map01_12.src="../../ui/3.0/map/pve49_0_sel.png";}
    PVE_map01_12.onmouseout = function(){PVE_map01_12.src="../../ui/3.0/map/pve49_0_map12.png";}
    PVE_map01_12.onmousedown = function(){
        PVE_map00_sel_none();
        PVE_map01_12.style.display = "none";
        PVE_map01_12_sel.style.display = "block";
        sound2.play();
        PVE_selMap_img.src="../../ui/3.0/map/pve49_0.png";
        PVE_map01_12_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_queding.onmouseup = function(){
            pve_selMap.style.display = "none";
            pve_map.style.display = "block";
            PVE_map_img.src="../../ui/3.0/map/pve49_0.png";
            PVE_map_name.src="../../ui/3.0/map/pve49_0_name.png";}}
    PVE_map01_12_sel.onmousedown = function(){PVE_map01_12_sel.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
    PVE_map01_12_sel.onmouseup = function(){PVE_map01_12_sel.style.cursor = 'url(../../cursor/dianji_0.png),auto';}
    PVE_map01_12_sel.ondblclick = function(){pve_selMap.style.display = "none";pve_map.style.display = "block";
        PVE_map_img.src="../../ui/3.0/map/pve49_0.png";
        PVE_map_name.src="../../ui/3.0/map/pve49_0_name.png";}
    
    

// 【地图选择器】滚动条
    var PVE_selMap_out=document.getElementById('PVE_selMap_out');
    var PVE_selMap_con=document.getElementById('PVE_selMap_con');
    var PVE_selMap_box=document.getElementById('PVE_selMap_box');
    var PVE_selMap_drag=document.getElementById('PVE_selMap_drag');
    PVE_selMap_drag.onmousedown=function (ev){
        // 按住进度条：点击音效、鼠标指针按下图片、图片改变
        sound2.play();
        PVE_selMap_drag.style.cursor = 'url(../../cursor/dianji_1.png),auto';
        PVE_selMap_drag.src = "../../ui/3.0/common/scl_block_0_0.png";

        var e=ev||window.event;
        if (e.preventDefault) {
            e.preventDefault();
        } else{
            e.returnValue=false;
        };
        var d_bkt=e.clientY-PVE_selMap_drag.offsetTop;
document.onmousemove=function (ev){
            var e=ev||window.event;
            var top=e.clientY-d_bkt;
            if (top<=0) {
                top=0;
            };
            if (top>=PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight) {
                top=PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight;
            };
            var scale=top/(PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight);
            var cony=scale*(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            PVE_selMap_drag.style.top=top+'px';
            PVE_selMap_con.style.top=-cony+'px';
            console.log(top);
            // 鼠标经过：音效、恢复鼠标指针、图片改变
            sound2.play();
            PVE_selMap_drag.src = "../../ui/3.0/common/scl_block_0_0.png";
        }
        document.onmouseup=function (){
            document.onmousemove=null;
            // 鼠标移开：恢复鼠标指针、图片改变
            PVE_selMap_drag.style.cursor = 'url(../../cursor/dianji_0.png),auto';
            PVE_selMap_drag.src = "../../ui/3.0/common/scl_block_0_1.png";
        }
    }
    var str=window.navigator.userAgent.toLowerCase();
    if (str.indexOf('firefox')!=-1) {//火狐浏览器
        PVE_selMap_out.addEventListener('DOMMouseScroll',function (e){
            e.preventDefault();//阻止窗口默认的滚动事件
        if (e.detail<0) {
            // var t=PVE_selMap_con.offsetTop+20;
            var t=PVE_selMap_con.offsetTop+35;
            if (t>=0) {
                t=0;
            };
            if (t<=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight)) {
                t=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            };
            var scale=t/(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            var top=scale*(PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight);
            // PVE_selMap_con.style.top=t+'px';
            PVE_selMap_con.style.top=t+'%';
            PVE_selMap_drag.style.top=-top+'px';
        };
        if (e.detail>0) {
            // var t=PVE_selMap_con.offsetTop-20;
            var t=PVE_selMap_con.offsetTop-35;
            if (t>=0) {
                t=0;
            };
            if (t<=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight)) {
                t=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            };
            var scale=t/(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            var top=scale*(PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight);
            // PVE_selMap_con.style.top=t+'px';
            PVE_selMap_con.style.top=t+'%';
            PVE_selMap_drag.style.top=-top+'px';
        };
        },false);
    } else{//非火狐浏览器
        PVE_selMap_out.onmousewheel=function (ev){
            var e=ev||window.event;
            if (e.preventDefault) {
                e.preventDefault();
            } else{
                e.returnValue=false;
            };
            if (e.wheelDelta>0) {
            // var t=PVE_selMap_con.offsetTop+20;
            // var t=PVE_selMap_con.offsetTop+35;
            var t=PVE_selMap_con.offsetTop+20;
            if (t>=0) {
                t=0;
            };
            if (t<=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight)) {
                t=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            };
            var scale=t/(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            var top=scale*(PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight);
            PVE_selMap_con.style.top=t+'px';
            // PVE_selMap_con.style.top=t+'%';
            PVE_selMap_drag.style.top=-top+'px';
        };
        if (e.wheelDelta<0) {
            // var t=PVE_selMap_con.offsetTop-20;
            // var t=PVE_selMap_con.offsetTop-35;
            var t=PVE_selMap_con.offsetTop-8;
            if (t>=0) {
                t=0;
            };
            if (t<=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight)) {
                t=-(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            };
            var scale=t/(PVE_selMap_con.clientHeight-PVE_selMap_out.clientHeight);
            var top=scale*(PVE_selMap_box.clientHeight-PVE_selMap_drag.clientHeight);
            PVE_selMap_con.style.top=t+'px';
            PVE_selMap_drag.style.top=-top+'px';
        };
        }
    };