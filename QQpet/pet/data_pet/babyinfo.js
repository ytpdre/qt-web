$SwfObj = (function(){
	var ua = navigator.userAgent.toLowerCase();
	var check = function(r){
		return r.test(ua);
	};
	var isIE = check(/msie/);
	var $ = function(_id){
		return document.getElementById(_id);
	}
	
	function flashStr(options){
		var wmode = options.opacity ?   'transparent' :'Window' ;
		var pstr = '';
		var id = options.id || new Date().getTime();
		var base = options.base;
		var url = options.url;
		var w = options.width;
		var h = options.height;
		if(base){
			base = '<param name="base" value="'+ base +'">';
		}else{
			base = '';
		}

		if(isIE){
			pstr = '<object id="' + id + '" classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="' +w+ '" height="' +h+ '"><param name="movie" value="' +url + '"><param name="quality" value="high"><param name="wmode" value="'+ wmode +'"><param name="allowScriptAccess" value="always">'+ base +'</object>';
		}else{
			pstr ='<object type="application/x-shockwave-flash" name="'+id+'" data="'+ url +'" width="' +w+ '" height="' +h+ '"><param name="movie" value="' +url + '"><param name="quality" value="high"><param name="wmode" value="'+ wmode +'"><param name="allowScriptAccess" value="always">'+ base +'</object>'
		}
		return pstr;
	};
	
	return {
		'str' : flashStr
	};
})();

$P = (function(){
	var leftIsShow = false;
	var eggList = []; //宠物蛋
	var msglist = {
		"pet_name_0" : "宠物昵称不能为空！",
		"pet_name_old" : "宠物昵称没有修改！",
		"master_name_0" : "主人昵称不能为空！",
		"change_name_ok" : "宠物昵称修改成功！",
		"change_mastername_ok" : "主人昵称修改成功！",
		"show_title_ok" : "显示称号成功！",
		"hide_title_ok" : "隐藏称号成功！",
		"edit_pet_name" : "修改宝贝昵称，将消耗一张改名卡，确认修改吗？"
	};
	
	var temp = '<div class="title_item"><h3 style="color:#<%=color%>"><%=name%></h3><p><%=desc%></p><p>获得时间：<%=time%></p><p class="show_title" id="show_title"><input name="title_show" type="checkbox" value="<%=id%>" <%=checked%> />显示该称号</p></div>';
	var temp_vip = '<div class="title_item"><h3 style="color:#<%=color%>"><%=name%></h3><p><img src="http://img.pet.qq.com/2013/vip_title/<%=id%>.gif" height="44" /></p><p><%=desc%></p><p>获得时间：<%=time%></p><p class="show_title" id="show_title"><input name="title_show" type="checkbox" value="<%=id%>" <%=checked%> />显示该称号</p></div>';
	var eggtemp = '<tr><td class="c1"><%=index%></td><td class="c2"><%=charm%></td><td class="c3"><%=iq%></td><td class="c4"><%=strong%></td><td class="c5"><%=sex%></td><td class="c6"><a href="#" data="<%=seq%>">赠送</a></td></tr>';
	
	var Tab = {
		currPanel : 0,
		el : $("#menu_0"),
		data : [],
		changeTab : function(currPanel){
			if($("#menu_"+currPanel).attr("class")=="curr"){
				return;
			}else{
				this.el.attr("class","");
			}
			
			$("#page_"+this.currPanel).hide();
			
			this.currPanel = currPanel || 0;
			this.el = $("#menu_"+this.currPanel);
			this.el.attr("class","curr");
			this.render();
			$("#page_"+this.currPanel).show();
			return false;
		},
		addEvent : function(){
			for(var i=0;i<$("#menu_list a").size();i++){
				var callback = _.bind(Tab.changeTab, Tab, i);
				$("#menu_list a").eq(i).bind('click',callback);
			}
		},
		render : function(){
			if(this.data[this.currPanel]){
				renderInfo(this.currPanel);
			}else{
				getInfo(this.currPanel);
			}
		}
	};
	
	var TitleTab = {
		currPanel : 0,
		el : $("#title_menu_0"),
		title_id : -1,
		titledata : null,
		changeTab : function(currPanel){
			if($("#title_menu_"+currPanel).attr("class")=="curr"){
				return;
			}else{
				this.el.attr("class","");
			}
			
			this.currPanel = currPanel || 0;
			this.el = $("#title_menu_"+this.currPanel);
			this.el.attr("class","curr");
			this.render();
			return false;
		},
		addEvent : function(){
			for(var i=0;i<$("#title_tab a").size();i++){
				var callback = _.bind(TitleTab.changeTab, TitleTab, i);
				$("#title_tab a").eq(i).bind('click',callback);
			}
		},
		render : function(){
			var isVipTitle = 0;
			var data = Tab.data[3];
			this.title_id = data.title_id;
			if(this.titledata == null){
				this.titledata = {};
				for(var i=0;i<data.titles.length;i++){
					var level = data.titles[i].level;
					if(!this.titledata[level]){
						this.titledata[level] = [];
					}
					this.titledata[level].push(data.titles[i]);
				}
			}
			
			var levelData = [];
			if(this.currPanel==5){//粉钻称号
				levelData = this.titledata["-1"] && insertTitleSort(this.titledata["-1"]);
				isVipTitle = 1;
			}else{
				levelData = this.titledata[this.currPanel+1] && insertTitleSort(this.titledata[this.currPanel+1]);
				isVipTitle = 0;
			}
			
			if(levelData && levelData.length>0){
				var tempHtml = "";
				for(var i=0;i<levelData.length;i++){
					if(isVipTitle){
						tempHtml += this.renderItem(levelData[i],temp_vip);
					}else{
						tempHtml += this.renderItem(levelData[i]);
					}
				}
				$("#title_content").html(tempHtml);
				$("#title_nohav").hide();
			}else{
				$("#title_content").html("");
				$("#title_nohav").show();
			}
			
			$('#title_list').tinyscrollbar({ size: 231,lockscroll: true});
		},
		renderItem : function(data,_temp){
			_temp = _temp ? _temp : temp;
			data.checked = '';
			if(data.id == this.title_id){
				data.checked = ' checked="checked"';
			}
			var template = _.template(_temp);
			return template(data);
		}
	};
	
	function formateTime(date){ //date ~ 2013-10-10 -> getTime()
		date = date.split("-");
		return (+new Date(parseInt(date[0]),parseInt(date[1],10)-1,parseInt(date[2],10)));
	};
	
	function insertTitleSort(array) { //称号按时间倒序排序(插入排序法)
		var temp;
		for (var i = 1; i < array.length; i++) {
			var temp = formateTime(array[i].time);
			var tempItem = array[i];
			for (var j = i; j > 0 && temp > formateTime(array[j - 1].time); j--) {
				array[j] = array[j - 1];
			}
			array[j] = tempItem;
		}
		return array;
	}
	
	function showMsg(msg,callback){
		callback = callback || function(){};
		if(MsgBoxCF){
			MsgBoxCF.alert({
				msg : msg,
				onSuccess : callback
			});
		}else{
			alert("请引入msgbox_cf.js!");
		}
	};
	
	function showConfirm(msg,callback){
		if(MsgBoxCF){
			MsgBoxCF.confirm({msg:msg,onSuccess:callback});
		}else{
			alert("请引入msgbox_cf.js!");
		}
	};
	
	function showAvatar(petid,level){
		var swf = $SwfObj.str({
			url:"http://img.pet.qq.com/avatar/CPetSprite.swf?petID="+petid+"&nLevel="+level+"&rt="+(+new Date),
			opacity:"transparent",
			width:140,
			height:140
		});
		$("#avatar").html(swf);
	};
	
	function showPublic(currPanel,reloadFlash){
		leftIsShow = true;
		reloadFlash = reloadFlash?true:false;
		var data = Tab.data[currPanel];
		
		$("#fenzuan").html('');
		if(data.vip_flag){
			$("#fenzuan").append('<img src="http://img.pet.qq.com/vip/vip_'+data.vip_level+'.png">');
		}else{
			$("#fenzuan").append('<img src="http://img.pet.qq.com/vip/vip0.png">');
		}
		if(data.vip_year_flag){
			$("#fenzuan").append('<img src="http://img.pet.qq.com/vip/vip_n.png">');
		}else{
			$("#fenzuan").append('<img src="http://img.pet.qq.com/vip/vip_nn.png">');
		}
		
		if(reloadFlash){
			showAvatar(data.petid,data.level);
		}
		
		$("#comm_qq_name").html(data.qq_name);
		$("#comm_pet_name").html(data.pet_name);
		$("#comm_title_name").html(data.title_name);
		$("#comm_title_name").css("color","#"+data.title_color);
	};
	
	function addEvent(){
		$("#color_select").click(function(){
			$("#color_panel").toggle();
			return false;
		});
		
		$("#color_panel").on("click","a",function(){
			var cls = $(this).find("em").attr("class");
			var colorId = cls.replace("color_","");
			$("#color_panel").hide();
			$("#color_select em").attr("class",cls);
			$("#pet_name").attr("class","nick text_"+colorId);
			return false;
		});
		
		$("#pet_name_color").click(function(){
			var cls = $("#color_select em").attr("class");
			var colorId = cls.replace("color_","");
			saveColor(colorId);
		});
		
		$("#auto_feed_btn").click(function(){
			openSub("http://web.pet.qq.com/fcgi-bin/numen?cmd=4");
			closeBabyinfo();
			return false;
		});
		
		$("#pet_name_edit").click(function(){
			var old_pet_name = "";
			try{
				var data = Tab.data[0];
				old_pet_name = data.pet_name;
			}catch(e){};
			
			var pet_name = $("#baby_nick input[name=pet_name]").val();
			
			if(pet_name.length>0){
				if(old_pet_name == pet_name){
					showMsg(msglist['pet_name_old']);
					return;
				}
				showConfirm(msglist['edit_pet_name'],function(){
					editPetName(pet_name);
				});
			}else{
				showMsg(msglist['pet_name_0']);
			}
			return false;
		});
		
		$("#master_name_edit").click(function(){
			var master_name = $("#baby_nick input[name=master_name]").val();
			if(master_name.length>0){
				editMasterName(master_name);
			}else{
				showMsg(msglist['master_name_0']);
			}
			return false;
		});
		
		$("#title_content").on("click","input",function(){
			var title_show = $("input[name=title_show]");
			var titleid = $(this).val();
			var checked = $(this).prop("checked");
			checked = checked ? 1:0;
			changeTitle(titleid,checked);
			title_show.each(function(i){
				if(titleid!=$(this).val()){
					$(this).prop("checked",false);
				}
			});
		});
		
		$("#egg_table").on("click","a",function(){
			var eggid = $(this).attr("data");
			var tr = $(this).parent().parent();
			$("#egg_ml").html(tr.find("td").eq(1).html());
			$("#egg_zl").html(tr.find("td").eq(2).html());
			$("#egg_wl").html(tr.find("td").eq(3).html());
			$("#egg_sex").html(tr.find("td").eq(4).html());
			$("#egg_input_id").val(eggid);
			$("#egg_input").val("");
			$("#egg_edit").show();
			return false;
		});
		$("#egg_table2").on("click","a",function(){
			var eggid = $(this).attr("data");
			var tr = $(this).parent().parent();
			$("#egg_ml").html(tr.find("td").eq(1).html());
			$("#egg_zl").html(tr.find("td").eq(2).html());
			$("#egg_wl").html(tr.find("td").eq(3).html());
			$("#egg_sex").html(tr.find("td").eq(4).html());
			$("#egg_input_id").val(eggid);
			$("#egg_input").val("");
			$("#egg_edit").show();
			return false;
		});
		
		$("#egg_edit_close").on("click",function(){
			$("#egg_edit").hide();
			return false;
		});
		
		$("#egg_btn_ok").on("click",function(){
			var eggid = $("#egg_input_id").val();
			var uin = $("#egg_input").val();
			sendEgg(eggid,uin);
			$("#egg_edit").hide();
			return false;
		});
		
		$("#egg_btn_cancel").on("click",function(){
			$("#egg_edit").hide();
			return false;
		});
		
		$("#fenzuan").on("click",function(){
			openVip();
			return false;
		});
		
		$(document).on("click","a",function(){
			this.blur();
		});
		
		$(document).on("selectstart",function(){return false;});
	};
	
	function renderInfo(currPanel){
		var data = Tab.data[currPanel];
		
		if(currPanel==0){
			data.pet_name_color = data.pet_name_color ? data.pet_name_color : 0;
			$("#qq").html(data.qq);
			$("#age").html(data.age);
			$("#sex").html(data.sex);
			$("#birthday").html(data.birthday);
			$("#level").html(data.level);
			$("#era").html(data.era);
			$("#growth").html(data.growth);
			$("#growth_remain").html(data.growth_remain);
			$("#auto_feed_flag").html(data.auto_feed_flag?"开启状态":"关闭状态");
			$("#color_select em").attr("class","color_"+data.pet_name_color);
			$("#comm_pet_name").attr("class","text_"+data.pet_name_color);
			$("#pet_name").attr("class","nick text_"+data.pet_name_color);

			if(data.auto_feed_flag){
				$("#auto_feed_btn").attr('class','btn btn_2');
			}else{
				$("#auto_feed_btn").attr('class','btn btn_1');
			}
			
			$("#baby_nick input[name=pet_name]").val(data.pet_name);
			$("#pet_name").html(data.pet_name);
			$("#baby_nick input[name=master_name]").val(data.master_name);
			
			if(!leftIsShow){
				showPublic(0,true);
			}
		}else if(currPanel==1){
			$("#strong").html(data.strong);
			$("#iq").html(data.iq);
			$("#charm").html(data.charm);
			$("#strong_prop").html(data.strong_prop);
			$("#iq_prop").html(data.iq_prop);
			$("#charm_prop").html(data.charm_prop);
			
			$("#starve").html(data.starve);
			$("#starve_max").html(data.starve_max);
			$("#starve_msg").html(data.starve_msg);
			$("#clean").html(data.clean);
			$("#clean_max").html(data.clean_max);
			$("#clean_msg").html(data.clean_msg);
			$("#feel").html(data.feel);
			$("#feel_max").html(data.feel_max);
			$("#feel_msg").html(data.feel_msg);
			$("#health").html(data.health);
			$("#health_max").html(data.health_max);
			$("#health_msg").html(data.health_msg);
			
			var starve_pro = Math.floor(data.starve/data.starve_max*193);
			var clean_pro = Math.floor(data.clean/data.clean_max*193);
			var feel_pro = Math.floor(data.feel/data.feel_max*193);
			var health_pro = Math.floor(data.health/data.health_max*193);
			$("#starve_pro").css('width',starve_pro);
			$("#clean_pro").css('width',clean_pro);
			$("#feel_pro").css('width',feel_pro);
			$("#health_pro").css('width',health_pro);
			
			$("#degree_msg").html(data.degree_msg);
			
			var travel_msg = data.travel_msg;
			if(data.travel_img){
				travel_msg = '<img src="'+data.travel_img+'" />' + travel_msg;
			}
			$("#title_honor").html(travel_msg);
		}else if(currPanel==2){
			var mate_name = "未婚";
			var mother_name = "地母";
			var father_name = "天父";
			var src = getUrlArgs('src');
			src = src=='desk' ? src : ''; //过滤
			
			if(data.marry_flag){
				if(data.mate_id!=0){
					mate_name = '<a href="http://act.pet.qq.com/newsub/babyinfo_other.html?petid='+data.mate_id+'&src='+src+'">'+data.mate_name+'</a>';
				}else{
					mate_name = data.mate_name;
				}
			}
			
			if(data.father_id!=0){
				father_name = '<a href="http://act.pet.qq.com/newsub/babyinfo_other.html?petid='+data.father_id+'&src='+src+'">'+data.father_name+'</a>';
			}else{
				father_name = data.father_name;
			}
			
			if(data.mother_id!=0){
				mother_name = '<a href="http://act.pet.qq.com/newsub/babyinfo_other.html?petid='+data.mother_id+'&src='+src+'">'+data.mother_name+'</a>';
			}else{
				mother_name = data.mother_name;
			}
			
			$("#father_name").html(father_name);
			$("#mother_name").html(mother_name);
			$("#mate_name").html(mate_name);
			$("#marry_date").html(data.marry_flag?data.marry_date:"未婚");
			
			getEgglist();
		}else if(currPanel==3){
			TitleTab.changeTab(0);	
		}
	};
	
	function pageselectCallback(page_id, jq){
		var start = page_id*5;
		var end = start+5;
		end = end>eggList.length ? eggList.length : end;
		
		var tempHtml = "";
		for(var i=start;i<end;i++){
			tempHtml += _.template(eggtemp,{charm:eggList[i][0],iq:eggList[i][1],strong:eggList[i][2],sex:eggList[i][3],seq:eggList[i][4],index:i+1});
		}
		$("#egg_table").html(tempHtml);
		$("#egg_table2").html(tempHtml);
	};
	
	function initEgglist(count){
		$("#egg_page").pagination(count, { 
			callback: pageselectCallback, 
			prev_text: '上一页', 
			next_text: '下一页', 
			items_per_page: 5, 
			num_display_entries: 6, 
			current_page: 0, 
			num_edge_entries: 2 
		}); 
	};
	
	function saveColor(colorId){
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=8&color="+colorId+"&callback=?", function(json){
			if(json.result==0){
				showMsg("修改昵称颜色成功！");
				$("#comm_pet_name").attr("class","text_"+colorId);
			}else{
				showMsg(json.msg);
			}
		});
	};
	
	function sendEgg(eggid,uin){
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=10&seq="+eggid+"&qq="+uin+"&callback=?", function(json){
			if(json.result==0){
				showMsg(json.msg);
				getEgglist();
			}else{
				showMsg(json.msg);
			}
		});
	};
	
	function getEgglist(){
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=9&callback=?", function(json){
			if(json.result==0){
				var len = json.data.length;
				eggList = json.data;
				initEgglist(len);
			}else{
				showMsg(json.msg);
			}
		});
	};
	
	function changeTitle(titleid,checked){
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=6&titleid="+titleid+"&status="+checked+"&callback=?", function(data){
			if(data.result==0){
				//更新左侧基础信息
				Tab.data[3].title_id = titleid;
				getInfo(3,function(){
					showPublic(3);
				});
				var msg = checked==0? msglist["hide_title_ok"]:msglist["show_title_ok"];
				showMsg(msg);
			}else{
				showMsg(data.msg);
			}
		});
	};
	
	function editPetName(_pet_name){
		var pet_name = encodeURIComponent(_pet_name);
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=4&name="+pet_name+"&callback=?", function(data){
			if(data.result==0){
				showMsg(msglist['change_name_ok']);
				$("#pet_name").html(_pet_name);
				$("#comm_pet_name").html(_pet_name);
				Tab.data[0].pet_name = _pet_name;
			}else if(data.result==-2){
				showMsg(data.msg,function(){
					openShop();
				});
			}else{
				showMsg(data.msg);
			}
		});
	};
	
	function editMasterName(_master_name){
		var master_name = encodeURIComponent(_master_name);
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd=5&name="+master_name+"&callback=?", function(data){
			if(data.result==0){
				showMsg(msglist['change_mastername_ok']);
			}else{
				showMsg(data.msg);
			}
		});
	};
	
	function getInfo(currPanel,callback){
		$.getJSON("http://x.pet.qq.com/babyinfo?cmd="+currPanel+"&callback=?", function(data){
			if(data.result==0){
				Tab.data[currPanel] = data;
				if(typeof callback == "function"){
					callback();
				}else{
					renderInfo(currPanel);
				}
			}else{
				showMsg(data.msg);
			}
		});
	};
	
	function openShop(){
		openFrame("http://web.pet.qq.com/web/market/frame.htm");
		closeBabyinfo();
	};

	function init(){
		Tab.addEvent();
		TitleTab.addEvent();
		getInfo(0);
		addEvent();
	};
	
	function getUrlArgs(_name){
		var url = window.location.href;
		if(new RegExp(".*\\b"+_name+"\\b(\\s*=([^&]+)).*", "gi").test(url)){
			return RegExp.$2;
		}else{
			return "";
		}
	}
	
	function getToken(){
		var hash = 5381, str = $.cookie.read('skey') || '';
		for (var i = 0, len = str.length; i < len; ++i) {
			hash += (hash << 5) + str.charCodeAt(i);
		}
		return hash & 0x7fffffff;
	}
	
	return {
		getToken : getToken,
		init : init
	};
})();

$(function(){
	$.ajaxSetup({
		data : {
			g_tk : $P.getToken()
		}
	});
	$P.init();
});