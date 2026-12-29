/*
 *msgbox_cf.js
*/
var MsgBoxCF = (function(){
	var wrap = '_cf_msgbox';
	var overlay = '_cf_overlay';
	var temp = '<div class="header"><a href="#" class="cf_close" onclick="MsgBoxCF.close();return false;"></a></div><div class="container"><div class="msg_main"><div class="msg_text" id="cf_msgbox_text"></div><div class="msg_btn two" id="cf_msgbox_btn"><a id="cf_msgbox_okbtn" href="#" class="btn_ok" title="确定" onclick="MsgBoxCF.ok();return false;"></a><a href="#" class="btn_cancel" title="取消" onclick="MsgBoxCF.cancel();return false;" id="cf_btn_cancel"></a></div></div></div><div class="footer"></div>';
	var ua = navigator.userAgent.toLowerCase(),
	check = function(r){
    	return r.test(ua);
    };
	var isIE = check(/msie/);
	var isIE6 = isIE && (!window.XMLHttpRequest);
	
	var $ = function(_id){
		return document.getElementById(_id);
	};
	
	var extend = function(o, c){
		if(o && c && typeof c == "object"){
			for(var p in c){
				o[p] = c[p];
			}
		}
		return o;
	};
	
	var config = {
		overlay : false,
		msg : "",
		onSuccess : function(){},
		onCancel : function(){},
		onClose : function(){}
	};
	
	var conf = {};
	
	function addElement(_id,_class){
		var docbody = document.body;
		if($(_id)==null){
			var divElement = document.createElement("div");
			divElement.id = _id;
			divElement.className = _class;
			docbody.appendChild(divElement);
			
			if(_id==wrap){
				$(wrap).innerHTML = temp;
			}
		}
		$(_id).style.display = "block";
	};
	
	function openMsg(opt){
		conf = {};
		extend(conf,config);
		extend(conf,opt);
		
		if(conf.overlay){
			if(isIE6){
				var docbody = document.body;
				var html = document.documentElement;
				docbody.style.width = "100%";
				docbody.style.height = "100%";
				html.style.width = "100%";
				html.style.height = "100%";
			}
			addElement(overlay,"cf_overlay");
		}
		addElement(wrap,"cf_msgbox");
		
		if(conf.okbtnCls && $("cf_msgbox_okbtn")){
			$("cf_msgbox_okbtn").className = conf.okbtnCls;
		}
		
		$("cf_msgbox_text").innerHTML = conf.msg;
	};
	
	function openAlert(opt){
		openMsg(opt);
		$("cf_msgbox_btn").className = "msg_btn one";
		$("cf_btn_cancel").style.display = "none";
	};
	
	function openConfirm(opt){
		openMsg(opt);
		$("cf_msgbox_btn").className = "msg_btn two";
		$("cf_btn_cancel").style.display = "";
	};
	
	function ok(){
		conf.onSuccess();
		closeMsg();
	};
	
	function cancel(){
		conf.onCancel();
		closeMsg();
	};
	
	function closeMsg(){
		if($(wrap)){
			$(wrap).style.display = "none";
		}
		if($(overlay)){
			$(overlay).style.display = "none";
		}
		conf.onClose();
	};
	
	return {
		'alert' : openAlert,
		'confirm' : openConfirm,
		'ok' : ok,
		'cancel' : cancel,
		'close' : closeMsg
	};
})();