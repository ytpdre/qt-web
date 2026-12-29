try{
	document.domain = 'qq.com';
}catch(e){}

var ISWEB = $ISWEB = (function(){
		try{
			var count = window.external.LOG_GetLogCount();
			if(count == undefined){
				return true;
			}else{
				var qt = window.external.MF_ExecuteCommand("GetClientInfo", null);
				if(qt != undefined){
					return true;
				}
			}
			return false;
		}catch(ex){
			return true;
		}
		
})();

var ISWEIDUAN = (function(){
		try{
			var qt = window.external.MF_ExecuteCommand("GetClientInfo", null);
			if(qt != undefined){
				return true;
			}else{
				return false;
			}
		}catch(ex){
			return false;
		}	
})();

var $WEIDUAN = {
	createIframe : function(op){
		var iframe = document.createElement('iframe');
		for (var o in op) {
			iframe[o] = op[o];
		}
		return iframe;
	},
	openIfrUrl:function(_url){
		if(document.getElementById("_wdiframe") != null){
			document.getElementById("_wdiframe").src = _url;
		}else{
			var iframe = $WEIDUAN.createIframe({
				width: 1,
				height: 1,
				scrolling: 'no',
				frameBorder: 'no',
				id:"_wdiframe"
			});
			iframe.src = _url;
			iframe.style.position="absolute";
			iframe.style.top="-1000px";
			iframe.style.left="-1000px";
			document.body.appendChild(iframe);
		}
	},
	openWeiduan:function(_url){
		$WEIDUAN.openIfrUrl(_url);
	}
};

function closeFrame(){
	var src = getUrlArgs('src');
	if(src=='desktop'){
		window.location.href = "http://resource.pet.qq.com/WebSoc/bin-release/index.html?rt="+(+new Date);
		return;
	}else if(src=='whiteday'){
		window.parent.PET.OpenMain('http://act.pet.qq.com/main/minigame_109.html', 960);
		return;
	}

	if($ISWEB){
		window.parent.PET.CloseMain();
	}else{
		window.close();
	}
};
function closeVip(){
	
	if($ISWEB){
		window.parent.PET.closeVip();
	}else{
		window.external.api_onvip_close();
	}
};
function closeSub(){

    if($ISWEB){
		window.parent.PET.CloseSub();
	}else{
		window.close();
	}
};
function closeWork(){
    if($ISWEB){
		window.parent.PET.CloseWork();
	}else{
		window.close();
	}
};
function closeStudy(){
    if($ISWEB){
		window.parent.PET.CloseStudy();
	}else{
		window.close();
	}
};
function closeBabyinfo(){
    if($ISWEB){
		window.parent.PET.CloseBabyinfo();
	}else{
		window.close();
	}
};
function closeNewsub(){
    if($ISWEB){
		window.parent.PET.CloseNewsub();
	}else{
		window.close();
	}
};
function closeMiddle(){
    if($ISWEB){
		window.parent.PET.CloseMid();
	}else{
		window.close();
	}
};
function openIE(url){
	if($ISWEB){
		var _win = window.open(url);
		/*if(_win == null || _win.closed){
          alert('您的浏览器启用弹出窗口过滤功能！\n\n请暂时先关闭此功能！');
		}*/
		if(!ISWEIDUAN){
			try{           
				_win.focus();
			}catch(e){
				alert('您的浏览器启用弹出窗口过滤功能！\n\n请暂时先关闭此功能！');
			}
		}
	}else{
		location.href = "pet://$IE$["+url+"]";
	}
};

function openVip(url,data){
	url = url || 'http://pay.qq.com/app/service/public/openservice.shtml?serviceCode=PETVIP&serviceName=%E7%B2%89%E9%92%BB&serviceFee=10&aid=bjgm';
	if($ISWEB){
		window.parent.PET.OpenVip(url,data);
	}else{
		location.href = "pet://$VIP$["+url+"]";
	}
};

function openSub(url){

	if($ISWEB){		
		window.parent.PET.OpenSub(url);
	}else{
		location.href = "pet://$SUB$["+url+"]";
	}
};

function openWork(url){
	if($ISWEB){		
		window.parent.PET.OpenWork(url);
	}
};
function openStudy(url){
	if($ISWEB){		
		window.parent.PET.OpenStudy(url);
	}
};
function openBabyinfo(url){
	if($ISWEB){		
		window.parent.PET.OpenBabyinfo(url);
	}
};
function openNewsub(url){
	if($ISWEB){		
		window.parent.PET.OpenNewsub(url);
	}
};

function openFrame(url, size){
	if($ISWEB){
		window.parent.PET.OpenMain(url, size);
	}else{
		location.href = "pet://$MAIN$["+url+"]";
	}
};

function openFlash(url, size){
	if($ISWEB){
		window.parent.PET.OpenFlashGame(url, size);
	}else{
		location.href="pet://$FLASHWEB$["+url+"]";
	}
};
function openMiddle(url){
	if($ISWEB){
		window.parent.PET.OpenMid(url);
	}else{
		location.href = "pet://$MIDDLE$["+url+"]";
	}
};
function openHome(){
	if($ISWEB){
		var rt = '?' + (new Date).getTime();
		window.parent.PET.OpenHome('http://resource.pet.qq.com/webhome/bin-release/index.html' + rt);
	}else{
		location.href = "pet://$IE$[http://pet.qq.com/main.htm?cmd=home]";
	}
};
function openCWQ(){
	window.parent.PET.OpenCWQ();
};
function closeCWQ(){
	window.parent.PET.CloseCWQ();
};
function SNS_GetSelfPetInfo(){
	var info = parent.SNS_GetSelfPetInfo();
	return info;
};
var NewGame = {
	'P' : null,
	'GetCacheParam' : function(){
		return NewGame.P;
	}
};
var QQPET_IE = /msie/.test(navigator.userAgent.toLowerCase());

var QQPET_READY = function (fn) {
	/in/.test(document.readyState) ? setTimeout(function () {
		QQPET_READY.call(window, fn);
	}, 10) : fn();
};

QQPET_READY(function(){
	
	if(ISWEB){
		window.npc = function(a, b, c){
			window.parent.PET.GoToNPC(a, b, c);
		}
		var addHandler = function(element, type, handler){
			if (element.addEventListener){
				element.addEventListener(type, handler, false);
			} else if (element.attachEvent){
				element.attachEvent("on" + type, handler);
			} else {
				element["on" + type] = handler;
			}
		};
		var cancelEvent = function(event){
			if (event.preventDefault){
				event.preventDefault();
			} else {
				event.returnValue = false;
			}
		};

		addHandler(document.body, "click", function(event){
			
			event = event || window.event;

			var target = event.target || event.srcElement;

			if(target.nodeName.toUpperCase() == "A"){
				
				var _link = target.href;
				
				if(_link.indexOf("#") != -1){
					cancelEvent(event);
					return;
				};
				if(/PET:\/\//g.test(_link.toUpperCase())){
					cancelEvent(event);
					PET.ParseURL(_link);
					return;
				}
			}
		});
	}else{
		window.npc = function(a, b){
			window.external.api_gotonpc(a, b, 0);
			window.close();
		};
	}
});

var PET = {
		MbCallback : null,
		Id : function(v){
			return document.getElementById(v);
		},
		Call : function(method, args){
			return parent.PET.CallMethod(method, args);
		},
		SendData : function(data){
			window.parent.PET.SendData(data);
		},
		SendData_webhome : function(data){
			window.parent.PET.SendData_webhome(data);
		},
		GetMovie : function(id){
			var flash;
			if(document[id]){  
				flash =  document[id];
			}
			else if(QQPET_IE){
				flash = window[id];
			}else{
				flash = PET.Id(id);
			}
			return flash;
		},
		SWFObject : function(options){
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
			if(QQPET_IE){
				
				pstr = '<object id="' + id + '" classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="' +w+ '" height="' +h+ '"><param name="movie" value="' +url + '"><param name="quality" value="high"><param name="wmode" value="'+ wmode +'"><param name="allowScriptAccess" value="always">'+ base +'</object>';
			}else{
				pstr ='<object type="application/x-shockwave-flash" id="'+id+'"  name="'+id+'"  data="'+ url +'" width="' +w+ '" height="' +h+ '"><param name="movie" value="' +url + '"><param name="quality" value="high"><param name="wmode" value="'+ wmode +'"><param name="allowScriptAccess" value="always">'+ base +'</object>'
			}
			return pstr;
		},
		LoadFlashGame : function(url, did, params){

			NewGame.P = params;//存参数
			
			var _base = url.substr(0, url.lastIndexOf('/')+1);

			var swf = {'url' : url, 'width' : 800, 'height' : 600, base : _base};

			var eid = did + "_EXT_SWF";

			swf.id = eid;

			PET.Id(did).innerHTML = PET.SWFObject(swf);

			window.parent.SOC.SetFlashGameObj(PET.GetMovie(eid));
		},
		StartPet : function(){

			parent.PET.StartPet();
		},
		Game960 : function(url, did, params){

			NewGame.P = params;//存参数
			
			var _base = url.substr(0, url.lastIndexOf('/')+1);

			var swf = {'url' : url, 'width' : 960, 'height' : 600, base : _base};

			var eid = did + "_EXT_SWF";

			swf.id = eid;

			PET.Id(did).innerHTML = PET.SWFObject(swf);

			window.parent.SOC.SetFlashGameObj(PET.GetMovie(eid));
		},
		CreateIframe : function(op){
			var iframe = document.createElement('iframe');
			for (var o in op) {
				iframe[o] = op[o];
			}
			return iframe;
		},
		ExecuteCommand : function(url){

			var iframe = PET.CreateIframe({
				width: 0,
				height: 0,
				scrolling: 'no',
				frameBorder: 'no'
			});
			iframe.src = url;
			document.body.appendChild(iframe);
			window.setTimeout(function () { document.body.removeChild(iframe); }, 1000);
		},
		ParseURL : function(url){
			try{
				if(ISWEB){
					window.parent.PET.ParseURL(url);
				}else{
					window.location.href = url;
				}
			}catch(e){
			
			}
		},
		OpenMb : function(url, callback){
			if($ISWEB){
				window.parent.PET.OpenMB(url, callback);
			}
		},
		OpenInvite : function(opt, callback){
			if($ISWEB){
				window.parent.PET.OpenInvite(opt, callback);
			}
		}
};
function openMbWin(url){
	PET.OpenMb(url, function(key){
			SWF.Pay(key);
	});
};
function openInvite(opt){
	PET.OpenInvite(opt, function(uinList){
			SWF.Invited(uinList);
	});
};

var PetParse = {
	parseURL : function(url){PET.ParseURL(url);}
};
var SWF = function(){
	var SWFOBJECT = null;
	var load = function(url, baseurl, width, height){
		width = width || 800;
		height = height || 600;
		var swfobj = {};
			swfobj.id = 'gameFlashObject' + (new Date).getTime();
			swfobj.width = width;
			swfobj.height = height;
			swfobj.url = url;
			swfobj.baseurl = baseurl || '';
		document.write('<div style="width:'+width+'px;height:'+height+'px;position:absolute;left:0;top:0">' + PET.SWFObject(swfobj) + '</div>');
		SWFOBJECT = PET.GetMovie(swfobj.id);

	};
	var pay = function(key){
		if(SWFOBJECT.payCallback){
			SWFOBJECT.payCallback(key);
		}
	};
	return {
		'Load' : load,
		'Pay' : pay,
		'Get' : function(){
			return SWFOBJECT;
		}
	}
}();

function getUrlArgs(_name){
	var url = window.location.href;
	if(new RegExp(".*\\b"+_name+"\\b(\\s*=([^&]+)).*", "gi").test(url)){
		return RegExp.$2;
	}else{
		return "";
	}
}

(function () {
	var opts = {
		path: false,
		domain: false,
		duration: false,
		secure: false,
		document: document
	};
	var set_options = function (options) {
		options = options || {};
		for (var o in opts) {
			if (!options[o]) {
				options[o] = opts[o];
			}
		}
		return options;
	}
	
	var read = function (key) {
		var options = set_options();
		var value = options.document.cookie.match('(?:^|;)\\s*' + key.replace(/([-.*+?^${}()|[\]\/\\])/g, '\\$1') + '=([^;]*)');
		return (value) ? decodeURIComponent(value[1]) : '';
	};
	
	var Cookie = {
		'read': read
	};
	
	window.Cookie = Cookie;
})();