window.onload = function(){
	// 弹窗：提示信息
		var window0 = document.getElementById('window0');
		var window2 = document.getElementById('window2');
		var guanbi = document.getElementById('guanbi');
		var tishixinxi_biaoti = document.getElementById('tishixinxi_biaoti');
		var tishixinxi_text = document.getElementById('tishixinxi_text');
	// 频道选择
		var pd_tab1 = document.getElementById('pd_tab1');
		var pd_tab2 = document.getElementById('pd_tab2');
		var pd_tab3 = document.getElementById('pd_tab3');
		var pd_tab4 = document.getElementById('pd_tab4');
		var pd_tab5 = document.getElementById('pd_tab5');
		var pd1_out_wrapper = document.getElementById('pd1_out_wrapper');
		var pd1_drag = document.getElementById('pd1_drag');
		var pd1_1 = document.getElementById('pd1_1');
		var pd1_2 = document.getElementById('pd1_2');
		var pd1_3 = document.getElementById('pd1_3');
		var pd1_4 = document.getElementById('pd1_4');
		var pd2_out_wrapper = document.getElementById('pd2_out_wrapper');
		var pd2_drag = document.getElementById('pd2_drag');
		var pd2_1 = document.getElementById('pd2_1');
		var pd2_2 = document.getElementById('pd2_2');
		var pd2_3 = document.getElementById('pd2_3');
		var pd2_4 = document.getElementById('pd2_4');	
		var pd3_out_wrapper = document.getElementById('pd3_out_wrapper');
		var pd3_1 = document.getElementById('pd3_1');
		var pd3_2 = document.getElementById('pd3_2');
		var pd3_3 = document.getElementById('pd3_3');
		var pd3_4 = document.getElementById('pd3_4');
		var pd3_5 = document.getElementById('pd3_5');
		var pd3_6 = document.getElementById('pd3_6');
		var pd3_7 = document.getElementById('pd3_7');
		var pd3_8 = document.getElementById('pd3_8');
		var pd3_9 = document.getElementById('pd3_9');
		var pd3_10 = document.getElementById('pd3_10');
		var pd3_11 = document.getElementById('pd3_11');
		var pd3_12 = document.getElementById('pd3_12');
		var pd3_13 = document.getElementById('pd3_13');
		var pd3_14 = document.getElementById('pd3_14');
		var pd3_15 = document.getElementById('pd3_15');
		var pd3_16 = document.getElementById('pd3_16');
		var pd3_17 = document.getElementById('pd3_17');
		var pd3_18 = document.getElementById('pd3_18');
		var pd3_19 = document.getElementById('pd3_19');
		var pd3_20 = document.getElementById('pd3_20');
		var pd3_21 = document.getElementById('pd3_21');
		var pd3_22 = document.getElementById('pd3_22');
		var pd3_23 = document.getElementById('pd3_23');
		var pd3_24 = document.getElementById('pd3_24');
		var pd3_25 = document.getElementById('pd3_25');
		var pd3_26 = document.getElementById('pd3_26');
		var pd3_27 = document.getElementById('pd3_27');
		var pd3_28 = document.getElementById('pd3_28');
		var pd3_29 = document.getElementById('pd3_29');
		var pd3_30 = document.getElementById('pd3_30');
		var pd3_31 = document.getElementById('pd3_31');
		var pd3_32 = document.getElementById('pd3_32');
		var pd3_33 = document.getElementById('pd3_33');
		var pd3_34 = document.getElementById('pd3_34');
		var pd3_35 = document.getElementById('pd3_35');
		var pd3_36 = document.getElementById('pd3_36');
		var pd3_37 = document.getElementById('pd3_37');
		var pd3_38 = document.getElementById('pd3_38');
		var pd3_39 = document.getElementById('pd3_39');
		var pd3_40 = document.getElementById('pd3_40');
		var pd3_41 = document.getElementById('pd3_41');
// 鼠标事件（经过+点击）
		pd_tab1.onmouseover = function(){
			pd_tab1.style.cursor = 'url(../../cursor/dianji_0.png),auto';
		}
		pd_tab1.onclick = function(){
			pd_tab1.src = "source_selSect/5.2/tab_practice_0_1.png";
			pd_tab2.src = "source_selSect/5.2/tab_greenhand_0_0.png";
			pd_tab3.src = "source_selSect/5.2/tab_freedom_0_0.png";
			pd_tab4.src = "source_selSect/5.2/tab_match_0_0.png";
			pd_tab5.src = "source_selSect/5.2/tab_party_0_0.png";
			pd1_out_wrapper.style.display = "block";
			pd1_drag.style.display = "block";
			pd2_out_wrapper.style.display = "none";
			pd2_drag.style.display = "none";
			pd3_out_wrapper.style.display = "none";
		}
		pd_tab2.onmouseover = function(){
			pd_tab2.style.cursor = 'url(../../cursor/dianji_0.png),auto';
		}
		pd_tab2.onclick = function(){
			pd_tab1.src = "source_selSect/5.2/tab_practice_0_0.png";
			pd_tab2.src = "source_selSect/5.2/tab_greenhand_0_1.png";
			pd_tab3.src = "source_selSect/5.2/tab_freedom_0_0.png";
			pd_tab4.src = "source_selSect/5.2/tab_match_0_0.png";
			pd_tab5.src = "source_selSect/5.2/tab_party_0_0.png";
			pd1_out_wrapper.style.display = "none";
			pd1_drag.style.display = "none";
			pd2_out_wrapper.style.display = "block";
			pd2_drag.style.display = "block";
			pd3_out_wrapper.style.display = "none";
		}
		pd_tab3.onmouseover = function(){
			pd_tab3.style.cursor = 'url(../../cursor/dianji_0.png),auto';
		}
		pd_tab3.onclick = function(){
			pd_tab1.src = "source_selSect/5.2/tab_practice_0_0.png";
			pd_tab2.src = "source_selSect/5.2/tab_greenhand_0_0.png";
			pd_tab3.src = "source_selSect/5.2/tab_freedom_0_1.png";
			pd_tab4.src = "source_selSect/5.2/tab_match_0_0.png";
			pd_tab5.src = "source_selSect/5.2/tab_party_0_0.png";
			pd1_out_wrapper.style.display = "none";
			pd1_drag.style.display = "none";
			pd2_out_wrapper.style.display = "none";
			pd2_drag.style.display = "none";
			pd3_out_wrapper.style.display = "block";
		}
		pd_tab4.onmouseover = function(){
			pd_tab4.style.cursor = 'url(../../cursor/dianji_0.png),auto';
		}
		pd_tab4.onclick = function(){
			pd_tab1.src = "source_selSect/5.2/tab_practice_0_0.png";
			pd_tab2.src = "source_selSect/5.2/tab_greenhand_0_0.png";
			pd_tab3.src = "source_selSect/5.2/tab_freedom_0_0.png";
			pd_tab4.src = "source_selSect/5.2/tab_match_0_1.png";
			pd_tab5.src = "source_selSect/5.2/tab_party_0_0.png";
			pd1_out_wrapper.style.display = "none";
			pd1_drag.style.display = "none";
			pd2_out_wrapper.style.display = "none";
			pd2_drag.style.display = "none";
			pd3_out_wrapper.style.display = "none";
		}
		pd_tab5.onmouseover = function(){
			pd_tab5.style.cursor = 'url(../../cursor/dianji_0.png),auto';
		}
		pd_tab5.onclick = function(){
			pd_tab1.src = "source_selSect/5.2/tab_practice_0_0.png";
			pd_tab2.src = "source_selSect/5.2/tab_greenhand_0_0.png";
			pd_tab3.src = "source_selSect/5.2/tab_freedom_0_0.png";
			pd_tab4.src = "source_selSect/5.2/tab_match_0_0.png";
			pd_tab5.src = "source_selSect/5.2/tab_party_0_1.png";
			pd1_out_wrapper.style.display = "none";
			pd1_drag.style.display = "none";
			pd2_out_wrapper.style.display = "none";
			pd2_drag.style.display = "none";
			pd3_out_wrapper.style.display = "none";
		}

// 单个频道区域（适用IE浏览器）
	// 1练习频道
		pd1_1.onmouseover = function(){
			pd1_1.style.cursor = 'url(../../cursor/dianji_0.png),auto';
			pd1_1.src = "source_selSect/5.2/img_sect_0_1.png";
		}
		pd1_1.onmouseout = function(){
			pd1_1.src = "source_selSect/5.2/img_sect_0_0.png";
		}
		pd1_1.onmousedown = function(){
			pd1_1.style.cursor = 'url(../../cursor/dianji_1.png),auto';
		}
		pd1_1.onclick = function(){
			// 点击音效
        	sound.play();
			window0.style.display = 'block';
        	window2.style.display = 'block';
			tishixinxi_biaoti.innerHTML = '';
			tishixinxi_text.innerHTML = '此小区的积分限制为0-500。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';
		}
		pd1_2.onmouseover = function(){pd1_2.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd1_2.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd1_2.onmouseout = function() {pd1_2.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd1_2.onmousedown = function(){pd1_2.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd1_2.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为0-500。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
		pd1_3.onmouseover = function(){pd1_3.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd1_3.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd1_3.onmouseout = function() {pd1_3.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd1_3.onmousedown = function(){pd1_3.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd1_3.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为0-500。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
		pd1_4.onmouseover = function(){pd1_4.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd1_4.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd1_4.onmouseout = function() {pd1_4.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd1_4.onmousedown = function(){pd1_4.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd1_4.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为0-500。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
	// 2新手频道
		pd2_1.onmouseover = function(){
			pd2_1.style.cursor = 'url(../../cursor/dianji_0.png),auto';
			pd2_1.src = "source_selSect/5.2/img_sect_0_1.png";
		}
		pd2_1.onmouseout = function(){
			pd2_1.src = "source_selSect/5.2/img_sect_0_0.png";
		}
		pd2_1.onmousedown = function(){pd2_1.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd2_1.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为500-10000。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';
		}
		pd2_2.onmouseover = function(){pd2_2.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd2_2.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd2_2.onmouseout = function() {pd2_2.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd2_2.onmousedown = function(){pd2_2.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd2_2.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为500-10000。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
		pd2_3.onmouseover = function(){pd2_3.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd2_3.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd2_3.onmouseout = function() {pd2_3.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd2_3.onmousedown = function(){pd2_3.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd2_3.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为500-10000。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
		pd2_4.onmouseover = function(){pd2_4.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd2_4.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd2_4.onmouseout = function() {pd2_4.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd2_4.onmousedown = function(){pd2_4.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd2_4.onclick = function(){sound.play();window0.style.display = 'block';window2.style.display = 'block';tishixinxi_text.innerHTML = '此小区的积分限制为500-10000。　您的积分不在此范围内，不能进入该小区，请选择其他小区。';}
	// 3自由频道
		pd3_1.onmouseover = function(){
			pd3_1.style.cursor = 'url(../../cursor/dianji_0.png),auto';
			pd3_1.src = "source_selSect/5.2/img_sect_0_1.png";
		}
		pd3_1.onmouseout = function(){
			pd3_1.src = "source_selSect/5.2/img_sect_0_0.png";
		}
		pd3_1.onmousedown = function(){
			pd3_1.style.cursor = 'url(../../cursor/dianji_1.png),auto';
		}
		pd3_1.onmouseup = function(){
			sound.play();
			setInterval("p3_1_open()",800);
			// window.open("../selRoom/index.htm?VER=5.2&PD=pd3_1","_self");
		}
		pd3_2.onmouseover = function(){pd3_2.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_2.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_2.onmouseout = function() {pd3_2.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_2.onmousedown = function(){pd3_2.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_2.onmouseup = function()  {sound.play();setInterval("p3_2_open()",800);}
		pd3_3.onmouseover = function(){pd3_3.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_3.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_3.onmouseout = function() {pd3_3.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_3.onmousedown = function(){pd3_3.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_3.onmouseup = function()  {sound.play();setInterval("p3_3_open()",800);}
		pd3_4.onmouseover = function(){pd3_4.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_4.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_4.onmouseout = function() {pd3_4.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_4.onmousedown = function(){pd3_4.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_4.onmouseup = function()  {sound.play();setInterval("p3_4_open()",800);}
		pd3_5.onmouseover = function(){pd3_5.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_5.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_5.onmouseout = function() {pd3_5.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_5.onmousedown = function(){pd3_5.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_5.onmouseup = function()  {sound.play();setInterval("p3_5_open()",800);}
		pd3_6.onmouseover = function(){pd3_6.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_6.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_6.onmouseout = function() {pd3_6.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_6.onmousedown = function(){pd3_6.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_6.onmouseup = function()  {sound.play();setInterval("p3_6_open()",800);}
		pd3_7.onmouseover = function(){pd3_7.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_7.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_7.onmouseout = function() {pd3_7.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_7.onmousedown = function(){pd3_7.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_7.onmouseup = function()  {sound.play();setInterval("p3_7_open()",800);}
		pd3_8.onmouseover = function(){pd3_8.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_8.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_8.onmouseout = function() {pd3_8.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_8.onmousedown = function(){pd3_8.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_8.onmouseup = function()  {sound.play();setInterval("p3_8_open()",800);}
		pd3_9.onmouseover = function(){pd3_9.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_9.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_9.onmouseout = function() {pd3_9.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_9.onmousedown = function(){pd3_9.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_9.onmouseup = function()  {sound.play();setInterval("p3_9_open()",800);}
		pd3_10.onmouseover = function(){pd3_10.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_10.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_10.onmouseout = function() {pd3_10.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_10.onmousedown = function(){pd3_10.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_10.onmouseup = function()  {sound.play();setInterval("p3_10_open()",800);}
		pd3_11.onmouseover = function(){pd3_11.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_11.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_11.onmouseout = function() {pd3_11.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_11.onmousedown = function(){pd3_11.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_11.onmouseup = function()  {sound.play();setInterval("p3_11_open()",800);}
		pd3_12.onmouseover = function(){pd3_12.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_12.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_12.onmouseout = function() {pd3_12.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_12.onmousedown = function(){pd3_12.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_12.onmouseup = function()  {sound.play();setInterval("p3_12_open()",800);}
		pd3_13.onmouseover = function(){pd3_13.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_13.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_13.onmouseout = function() {pd3_13.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_13.onmousedown = function(){pd3_13.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_13.onmouseup = function()  {sound.play();setInterval("p3_13_open()",800);}
		pd3_14.onmouseover = function(){pd3_14.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_14.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_14.onmouseout = function() {pd3_14.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_14.onmousedown = function(){pd3_14.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_14.onmouseup = function()  {sound.play();setInterval("p3_14_open()",800);}
		pd3_15.onmouseover = function(){pd3_15.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_15.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_15.onmouseout = function() {pd3_15.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_15.onmousedown = function(){pd3_15.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_15.onmouseup = function()  {sound.play();setInterval("p3_15_open()",800);}
		pd3_16.onmouseover = function(){pd3_16.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_16.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_16.onmouseout = function() {pd3_16.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_16.onmousedown = function(){pd3_16.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_16.onmouseup = function()  {sound.play();setInterval("p3_16_open()",800);}
		pd3_17.onmouseover = function(){pd3_17.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_17.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_17.onmouseout = function() {pd3_17.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_17.onmousedown = function(){pd3_17.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_17.onmouseup = function()  {sound.play();setInterval("p3_17_open()",800);}
		pd3_18.onmouseover = function(){pd3_18.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_18.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_18.onmouseout = function() {pd3_18.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_18.onmousedown = function(){pd3_18.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_18.onmouseup = function()  {sound.play();setInterval("p3_18_open()",800);}
		pd3_19.onmouseover = function(){pd3_19.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_19.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_19.onmouseout = function() {pd3_19.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_19.onmousedown = function(){pd3_19.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_19.onmouseup = function()  {sound.play();setInterval("p3_19_open()",800);}
		pd3_20.onmouseover = function(){pd3_20.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_20.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_20.onmouseout = function() {pd3_20.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_20.onmousedown = function(){pd3_20.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_20.onmouseup = function()  {sound.play();setInterval("p3_20_open()",800);}
		pd3_21.onmouseover = function(){pd3_21.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_21.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_21.onmouseout = function() {pd3_21.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_21.onmousedown = function(){pd3_21.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_21.onmouseup = function()  {sound.play();setInterval("p3_21_open()",800);}
		pd3_22.onmouseover = function(){pd3_22.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_22.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_22.onmouseout = function() {pd3_22.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_22.onmousedown = function(){pd3_22.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_22.onmouseup = function()  {sound.play();setInterval("p3_22_open()",800);}
		pd3_23.onmouseover = function(){pd3_23.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_23.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_23.onmouseout = function() {pd3_23.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_23.onmousedown = function(){pd3_23.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_23.onmouseup = function()  {sound.play();setInterval("p3_23_open()",800);}
		pd3_24.onmouseover = function(){pd3_24.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_24.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_24.onmouseout = function() {pd3_24.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_24.onmousedown = function(){pd3_24.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_24.onmouseup = function()  {sound.play();setInterval("p3_24_open()",800);}
		pd3_25.onmouseover = function(){pd3_25.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_25.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_25.onmouseout = function() {pd3_25.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_25.onmousedown = function(){pd3_25.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_25.onmouseup = function()  {sound.play();setInterval("p3_25_open()",800);}
		pd3_26.onmouseover = function(){pd3_26.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_26.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_26.onmouseout = function() {pd3_26.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_26.onmousedown = function(){pd3_26.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_26.onmouseup = function()  {sound.play();setInterval("p3_26_open()",800);}
		pd3_27.onmouseover = function(){pd3_27.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_27.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_27.onmouseout = function() {pd3_27.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_27.onmousedown = function(){pd3_27.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_27.onmouseup = function()  {sound.play();setInterval("p3_27_open()",800);}
		pd3_28.onmouseover = function(){pd3_28.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_28.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_28.onmouseout = function() {pd3_28.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_28.onmousedown = function(){pd3_28.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_28.onmouseup = function()  {sound.play();setInterval("p3_28_open()",800);}
		pd3_29.onmouseover = function(){pd3_29.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_29.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_29.onmouseout = function() {pd3_29.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_29.onmousedown = function(){pd3_29.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_29.onmouseup = function()  {sound.play();setInterval("p3_29_open()",800);}
		pd3_30.onmouseover = function(){pd3_30.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_30.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_30.onmouseout = function() {pd3_30.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_30.onmousedown = function(){pd3_30.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_30.onmouseup = function()  {sound.play();setInterval("p3_30_open()",800);}
		pd3_31.onmouseover = function(){pd3_31.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_31.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_31.onmouseout = function() {pd3_31.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_31.onmousedown = function(){pd3_31.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_31.onmouseup = function()  {sound.play();setInterval("p3_31_open()",800);}
		pd3_32.onmouseover = function(){pd3_32.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_32.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_32.onmouseout = function() {pd3_32.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_32.onmousedown = function(){pd3_32.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_32.onmouseup = function()  {sound.play();setInterval("p3_32_open()",800);}
		pd3_33.onmouseover = function(){pd3_33.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_33.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_33.onmouseout = function() {pd3_33.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_33.onmousedown = function(){pd3_33.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_33.onmouseup = function()  {sound.play();setInterval("p3_33_open()",800);}
		pd3_34.onmouseover = function(){pd3_34.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_34.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_34.onmouseout = function() {pd3_34.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_34.onmousedown = function(){pd3_34.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_34.onmouseup = function()  {sound.play();setInterval("p3_34_open()",800);}
		pd3_35.onmouseover = function(){pd3_35.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_35.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_35.onmouseout = function() {pd3_35.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_35.onmousedown = function(){pd3_35.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_35.onmouseup = function()  {sound.play();setInterval("p3_35_open()",800);}
		pd3_36.onmouseover = function(){pd3_36.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_36.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_36.onmouseout = function() {pd3_36.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_36.onmousedown = function(){pd3_36.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_36.onmouseup = function()  {sound.play();setInterval("p3_36_open()",800);}
		pd3_37.onmouseover = function(){pd3_37.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_37.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_37.onmouseout = function() {pd3_37.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_37.onmousedown = function(){pd3_37.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_37.onmouseup = function()  {sound.play();setInterval("p3_37_open()",800);}
		pd3_38.onmouseover = function(){pd3_38.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_38.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_38.onmouseout = function() {pd3_38.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_38.onmousedown = function(){pd3_38.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_38.onmouseup = function()  {sound.play();setInterval("p3_38_open()",800);}
		pd3_39.onmouseover = function(){pd3_39.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_39.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_39.onmouseout = function() {pd3_39.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_39.onmousedown = function(){pd3_39.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_39.onmouseup = function()  {sound.play();setInterval("p3_39_open()",800);}
		pd3_40.onmouseover = function(){pd3_40.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_40.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_40.onmouseout = function() {pd3_40.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_40.onmousedown = function(){pd3_40.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_40.onmouseup = function()  {sound.play();setInterval("p3_40_open()",800);}
		pd3_41.onmouseover = function(){pd3_41.style.cursor = 'url(../../cursor/dianji_0.png),auto';pd3_41.src = "source_selSect/5.2/img_sect_0_1.png";}
		pd3_41.onmouseout = function() {pd3_41.src = "source_selSect/5.2/img_sect_0_0.png";}
		pd3_41.onmousedown = function(){pd3_41.style.cursor = 'url(../../cursor/dianji_1.png),auto';}
		pd3_41.onmouseup = function()  {sound.play();setInterval("p3_41_open()",800);}

	}

// 进入大厅
	function p3_1_open(){
		window.open("../selRoom/index.html?VER=5.2&PD=pd3_1","_self");
	}
	function p3_2_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_2","_self");}
	function p3_3_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_3","_self");}
	function p3_4_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_4","_self");}
	function p3_5_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_5","_self");}
	function p3_6_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_6","_self");}
	function p3_7_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_7","_self");}
	function p3_8_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_8","_self");}
	function p3_9_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_9","_self");}
	function p3_10_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_10","_self");}
	function p3_11_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_11","_self");}
	function p3_12_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_12","_self");}
	function p3_13_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_13","_self");}
	function p3_14_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_14","_self");}
	function p3_15_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_15","_self");}
	function p3_16_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_16","_self");}
	function p3_17_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_17","_self");}
	function p3_18_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_18","_self");}
	function p3_19_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_19","_self");}
	function p3_20_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_20","_self");}
	function p3_21_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_21","_self");}
	function p3_22_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_22","_self");}
	function p3_23_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_23","_self");}
	function p3_24_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_24","_self");}
	function p3_25_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_25","_self");}
	function p3_26_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_26","_self");}
	function p3_27_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_27","_self");}
	function p3_28_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_28","_self");}
	function p3_29_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_29","_self");}
	function p3_30_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_30","_self");}
	function p3_31_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_31","_self");}
	function p3_32_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_32","_self");}
	function p3_33_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_33","_self");}
	function p3_34_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_34","_self");}
	function p3_35_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_35","_self");}
	function p3_36_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_36","_self");}
	function p3_37_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_37","_self");}
	function p3_38_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_38","_self");}
	function p3_39_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_39","_self");}
	function p3_40_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_40","_self");}
	function p3_41_open(){window.open("../selRoom/index.html?VER=5.2&PD=pd3_41","_self");}
