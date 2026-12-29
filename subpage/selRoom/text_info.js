// 【文字排列】
//  个人资料i：iQQ/iName/iSex/iState/
    // removeiState();
    appendiQQ();appendiName();appendiSex();appendiState();
    appendiStateSER();
    appendiStatePD();appendiStatePD_name();
    
    
    // function removeiQQ(){ iQQ = document.getElementById('iQQ');
    //     iQQ.parentNode.removeChild(iQQ);}
    // function removeiState(){ iState = document.getElementById('iState');
    //     iState.parentNode.removeChild(iState);}  
    
    // 添加文字信息
    function appendiQQ(){
    // 个人资料-QQ号码：iQQ
        // 设定div前端标签
        var iQQ_div = document.createElement('div');
        iQQ_div.id = "iQQ";
        document.body.appendChild(iQQ_div);
        let iQQ_text = iQQ_info.innerHTML;
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iQQ_text_left;
        let iQQ_text_add;
        // let iQQ_number_width;
        // 文字长度：10个数字：第一个字35.0%，间隔0.7%。
        iQQ_text_left = 35.0;iQQ_text_add = 0.7;
        
        for (var j=0; j < iQQ_text.length; j++) {
            // 设定img前端标签
            var iQQ_text_img = document.createElement('img');
            iQQ_text_img.id = "iQQ_text";
            iQQ_text_img.src = "../../ui/font/"+iQQ_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iQQ').appendChild(iQQ_text_img);
            // 判断是否为汉字：true是汉字则间隔1.5%，false非汉字（数字符号）则间隔0.7%，且每个数字宽度0.6%……
            var cn=(/[\u4e80-\u9fa5]/g).test(iQQ_text[j]); //这是判断是否为汉字的正则表达式。
            // console.log(cn);
            if(cn==true){iQQ_text_add = 1.5}
            else if(cn==false){iQQ_text_add = 0.7;iQQ_text_img.style.width = 0.6+"%";
                // ……top往下0.3%（原top:17.4%）、height往上0.5%（原height:1.8%）。
                iQQ_text_img.style.top = 17.7+"%";iQQ_text_img.style.height = 1.3+"%";}
            // 文字间隔left+=0.7%，全长width=0.7*10=7%
            iQQ_text_img.style.left = iQQ_text_left+"%";
            iQQ_text_left += iQQ_text_add;
        }
    }
    
    function appendiName(){
    // 个人资料-昵称：iName
        // 【参考值】首个文字top: 21.4%;left: 35%;width:1.3%;height:1.8%;
        // 设定div前端标签
        var iName_div = document.createElement('div');
        iName_div.id = "iName";
        document.body.appendChild(iName_div);
        let iName_text = iName_info.innerHTML;
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iName_text_left;
        let iName_text_add;
        // let iName_number_width;
        // 文字长度：8个汉字：第一个字35.0%，间隔1.5%。
        iName_text_left = 35.0;iName_text_add = 1.5;
        
        for (var j=0; j < iName_text.length; j++) {
            // 设定img前端标签
            var iName_text_img = document.createElement('img');
            iName_text_img.id = "iName_text";
            iName_text_img.src = "../../ui/font/"+iName_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iName').appendChild(iName_text_img);
            // 判断是否为汉字：true是汉字则间隔1.5%，false非汉字（数字符号）则间隔0.7%，且每个数字宽度0.6%……
            var cn=(/[\u4e80-\u9fa5]/g).test(iName_text[j]); //这是判断是否为汉字的正则表达式。
            // console.log(cn);
            if(cn==true){iName_text_add = 1.5}
            else if(cn==false){iName_text_add = 0.7;iName_text_img.style.width = 0.6+"%";
                // ……top往下0.3%（原top:21.4%）、height往上0.5%（原height:1.8%）。
                iName_text_img.style.top = 21.7+"%";iName_text_img.style.height = 1.3+"%";}
            iName_text_img.style.left = iName_text_left+"%";
            iName_text_left += iName_text_add;
        }
    }
    
    function appendiSex(){
    // 个人资料-性别：iSex
        // 设定div前端标签
        var iSex_div = document.createElement('div');
        iSex_div.id = "iSex";
        document.body.appendChild(iSex_div);
        let iSex_text = iSex_info.innerHTML;
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iSex_text_left;
        let iSex_text_add;
        // let iSex_number_width;
        // 文字长度：8个汉字：第一个字38.0%，间隔1.5%。
        iSex_text_left = 38.8;iSex_text_add = 1.5;
        for (var j=0; j < iSex_text.length; j++) {
            // 设定img前端标签
            var iSex_text_img = document.createElement('img');
            iSex_text_img.id = "iSex_text";
            iSex_text_img.src = "../../ui/font/"+iSex_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iSex').appendChild(iSex_text_img);
            // 固定汉字（无需判断是否为汉字）
            iSex_text_img.style.left = iSex_text_left+"%";
            iSex_text_left += iSex_text_add;
        }
    }
    
    function appendiState(){
    // 个人资料-状态1：iState
        // 设定div前端标签
        var iState_div = document.createElement('div');
        iState_div.id = "iState";
        document.body.appendChild(iState_div);
        let iState_text = iState_info.innerHTML;
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iState_text_left;
        let iState_text_add;
        // let iState_number_width;
        // 文字长度：8个汉字：第一个字35.0%，间隔1.5%。
        iState_text_left = 35;iState_text_add = 1.5;
        for (var j=0; j < iState_text.length; j++) {
            // 设定img前端标签
            var iState_text_img = document.createElement('img');
            iState_text_img.id = "iState_text";
            iState_text_img.src = "../../ui/font/"+iState_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iState').appendChild(iState_text_img);
            // 固定汉字（无需判断是否为汉字）
            iState_text_img.style.left = iState_text_left+"%";
            iState_text_left += iState_text_add;
        }
    }
    
    function appendiStateSER(){
    // 个人资料-状态2：iStateSER
        // div前端标签（放入iState_div） = iStateSER_info.innerHTML;
        let iStateSER_text;
        // let iStateSER_text = "【频道】自由（东部电信）";
        // 【js判断】传参
        var request={
			QueryString : function(val){
				var uri = window.location.search;
				var re = new RegExp("" +val+ "=([^\&\?]*)", "ig");
				return ((uri.match(re))?(uri.match(re)[0].substr(val.length+1)):null); 
			}
		}
		var SER = request.QueryString("SER");
        // console.log(SER);
        if(SER=="east"){iStateSER_text="【频道】自由（东部电信）";}
        if(SER=="west"){iStateSER_text="【频道】自由（西部电信）";}
        if(SER=="south"){iStateSER_text="【频道】自由（南部电信）";}
        if(SER=="north"){iStateSER_text="【频道】自由（北部网通）";}
        
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iStateSER_text_left;
        let iStateSER_text_add;
        // let iStateSER_number_width;
        // 文字长度：8个汉字：第一个字35.0%，间隔1.5%。
        iStateSER_text_left = 35;iStateSER_text_add = 1.5;
        for (var j=0; j < iStateSER_text.length; j++) {
            
            // 设定img前端标签
            var iStateSER_text_img = document.createElement('img');
            iStateSER_text_img.id = "iStateSER_text";
            iStateSER_text_img.src = "../../ui/font/"+iStateSER_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iState').appendChild(iStateSER_text_img);
            // 判断是否为汉字：true是汉字则间隔1.5%，false非汉字（数字符号）则间隔0.7%，且每个数字宽度0.6%……
            // var cn=(/[\u4e80-\u9fa5]/g).test(iStateSER_text[j]); //这是判断是否为汉字的正则表达式。
            // // console.log(cn);
            // if(cn==true){iStateSER_text_add = 1.5}
            // // 特殊汉字被识别为非汉字
            // if(iStateSER_text[j]=="东"){iStateSER_text_add = 1.5}
            // else if(cn==false){iStateSER_text_add = 0.7;iStateSER_text_img.style.width = 0.6+"%";
            //     // ……top往下0.3%（原top:39.8%）、height往上0.5%（原height:1.8%）。
            //     iStateSER_text_img.style.top = 40.1+"%";iStateSER_text_img.style.height = 1.3+"%";}
            iStateSER_text_img.style.left = iStateSER_text_left+"%";
            iStateSER_text_left += iStateSER_text_add;
        }
    }
    
    function appendiStatePD(){
    // 个人资料-状态3：iStatePD
        // div前端标签（放入iState_div）
        let iStatePD_text = iStatePD_info.innerHTML;
        // console.log(iStatePD_text);
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iStatePD_text_left;
        let iStatePD_text_add;
        // let iStatePD_number_width;
        // 文字长度：4个汉字：第一个字35.0%，间隔1.5%。
        iStatePD_text_left = 35;iStatePD_text_add = 1.5;
        for (var j=0; j < iStatePD_text.length; j++) {
            // 设定img前端标签
            var iStatePD_text_img = document.createElement('img');
            iStatePD_text_img.id = "iStatePD_text";
            iStatePD_text_img.src = "../../ui/font/"+iStatePD_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iState').appendChild(iStatePD_text_img);
            // 判断是否为汉字：true是汉字则间隔1.5%，false非汉字（数字符号）则间隔0.7%，且每个数字宽度0.6%……
            // var cn=(/[\u4e80-\u9fa5]/g).test(iStatePD_text[j]); //这是判断是否为汉字的正则表达式。
            // // console.log(cn);
            // if(cn==true){iStatePD_text_add = 1.5}
            // else if(cn==false){iStatePD_text_add = 0.7;iStatePD_text_img.style.width = 0.6+"%";
            //     // ……top往下0.3%（原top:42.3%）、height往上0.5%（原height:1.8%）。
            //     iStatePD_text_img.style.top = 42.7+"%";iStatePD_text_img.style.height = 1.3+"%";}
            iStatePD_text_img.style.left = iStatePD_text_left+"%";
            iStatePD_text_left += iStatePD_text_add;
        }
    }
    
    function appendiStatePD_name(){
    // 个人资料-状态3：iStatePD_name
        // div前端标签（放入iState_div）= iStatePD_name_info.innerHTML;
        let iStatePD_name_text;
        // 【js判断】传参
        var request={
			QueryString : function(val){
				var uri = window.location.search;
				var re = new RegExp("" +val+ "=([^\&\?]*)", "ig");
				return ((uri.match(re))?(uri.match(re)[0].substr(val.length+1)):null); 
			}
		}
		var SER = request.QueryString("SER");
		var PD = request.QueryString("PD");
        // console.log(SER,PD);
        // PD小区名称
        if(PD=="pd3_1"){iStatePD_name_text="静音游戏区1";}
		else if(PD=="pd3_2"){iStatePD_name_text="静音游戏区2";}
		else if(SER=="east" && PD=="pd3_3"){iStatePD_name_text="上海小区1";}
		else if(SER=="east" && PD=="pd3_4"){iStatePD_name_text="上海小区2";}
		else if(SER=="east" && PD=="pd3_5"){iStatePD_name_text="上海小区3";}
		else if(SER=="east" && PD=="pd3_6"){iStatePD_name_text="上海小区4";}
		else if(SER=="east" && PD=="pd3_7"){iStatePD_name_text="浙江小区1";}
		else if(SER=="east" && PD=="pd3_8"){iStatePD_name_text="浙江小区2";}
		else if(SER=="east" && PD=="pd3_9"){iStatePD_name_text="江苏小区1";}
		else if(SER=="east" && PD=="pd3_10"){iStatePD_name_text="江苏小区2";}
		else if(SER=="east" && PD=="pd3_11"){iStatePD_name_text="湖北小区1";}
		else if(SER=="east" && PD=="pd3_12"){iStatePD_name_text="湖北小区2";}
		else if(SER=="west" && PD=="pd3_3"){iStatePD_name_text="成都小区1";}
		else if(SER=="west" && PD=="pd3_4"){iStatePD_name_text="成都小区2";}
		else if(SER=="west" && PD=="pd3_5"){iStatePD_name_text="成都小区3";}
		else if(SER=="west" && PD=="pd3_6"){iStatePD_name_text="成都小区4";}
		else if(SER=="west" && PD=="pd3_7"){iStatePD_name_text="西安小区1";}
		else if(SER=="west" && PD=="pd3_8"){iStatePD_name_text="西安小区2";}
		else if(SER=="west" && PD=="pd3_9"){iStatePD_name_text="西安小区3";}
		else if(SER=="west" && PD=="pd3_10"){iStatePD_name_text="西安小区4";}
		else if(SER=="west" && PD=="pd3_11"){iStatePD_name_text="重庆小区";}
		else if(SER=="west" && PD=="pd3_12"){iStatePD_name_text="新疆小区";}
		else if(SER=="south" && PD=="pd3_3"){iStatePD_name_text="广州小区1";}
		else if(SER=="south" && PD=="pd3_4"){iStatePD_name_text="广州小区2";}
		else if(SER=="south" && PD=="pd3_5"){iStatePD_name_text="深圳小区1";}
		else if(SER=="south" && PD=="pd3_6"){iStatePD_name_text="深圳小区2";}
		else if(SER=="south" && PD=="pd3_7"){iStatePD_name_text="广西小区";}
		else if(SER=="south" && PD=="pd3_8"){iStatePD_name_text="湖南小区";}
		else if(SER=="south" && PD=="pd3_9"){iStatePD_name_text="福建小区";}
		else if(SER=="south" && PD=="pd3_10"){iStatePD_name_text="海南小区";}
		else if(SER=="south" && PD=="pd3_11"){iStatePD_name_text="港澳小区";}
		else if(SER=="south" && PD=="pd3_12"){iStatePD_name_text="云贵小区";}
		else if(SER=="north" && PD=="pd3_3"){iStatePD_name_text="北京小区1";}
		else if(SER=="north" && PD=="pd3_4"){iStatePD_name_text="北京小区2";}
		else if(SER=="north" && PD=="pd3_5"){iStatePD_name_text="天津小区1";}
		else if(SER=="north" && PD=="pd3_6"){iStatePD_name_text="天津小区2";}
		else if(SER=="north" && PD=="pd3_7"){iStatePD_name_text="东北小区1";}
		else if(SER=="north" && PD=="pd3_8"){iStatePD_name_text="东北小区2";}
		else if(SER=="north" && PD=="pd3_9"){iStatePD_name_text="东北小区3";}
		else if(SER=="north" && PD=="pd3_10"){iStatePD_name_text="东北小区4";}
		else if(SER=="north" && PD=="pd3_11"){iStatePD_name_text="山东小区";}
		else if(SER=="north" && PD=="pd3_12"){iStatePD_name_text="河南小区";}
		else if(PD=="pd3_13"){iStatePD_name_text="抢包子专区1";}
		else if(PD=="pd3_14"){iStatePD_name_text="抢包子专区2";}
		else if(PD=="pd3_15"){iStatePD_name_text="英雄专区1";}
		else if(PD=="pd3_16"){iStatePD_name_text="英雄专区2";}
		else if(PD=="pd3_17"){iStatePD_name_text="夺宝专区1";}
		else if(PD=="pd3_18"){iStatePD_name_text="夺宝专区2";}
		else if(PD=="pd3_19"){iStatePD_name_text="探险专区1";}
		else if(PD=="pd3_20"){iStatePD_name_text="探险专区2";}
		else if(PD=="pd3_21"){iStatePD_name_text="足球专区";}
		else if(PD=="pd3_22"){iStatePD_name_text="比武专区";}
		else if(PD=="pd3_23"){iStatePD_name_text="单身情缘";}
		else if(PD=="pd3_24"){iStatePD_name_text="比翼双飞";}
		else if(PD=="pd3_25"){iStatePD_name_text="技术交流1";}
		else if(PD=="pd3_26"){iStatePD_name_text="技术交流2";}
		else if(PD=="pd3_27"){iStatePD_name_text="家族交流1";}
		else if(PD=="pd3_28"){iStatePD_name_text="家族交流2";}
		else if(PD=="pd3_29"){iStatePD_name_text="白羊座布丁";}
		else if(PD=="pd3_30"){iStatePD_name_text="金牛座奶糖";}
		else if(PD=="pd3_31"){iStatePD_name_text="双子座豆包";}
		else if(PD=="pd3_32"){iStatePD_name_text="巨蟹座葱卷";}
		else if(PD=="pd3_33"){iStatePD_name_text="狮子座冰糖";}
		else if(PD=="pd3_34"){iStatePD_name_text="处女座蜜糖";}
		else if(PD=="pd3_35"){iStatePD_name_text="天秤座蛋挞";}
		else if(PD=="pd3_36"){iStatePD_name_text="天蝎座姜糖";}
		else if(PD=="pd3_37"){iStatePD_name_text="射手座芝士";}
		else if(PD=="pd3_38"){iStatePD_name_text="摩羯座咖啡";}
		else if(PD=="pd3_39"){iStatePD_name_text="水瓶座酥糖";}
		else if(PD=="pd3_40"){iStatePD_name_text="双鱼座软糖";}
		else if(SER!="north" && PD=="pd3_41"){iStatePD_name_text="电信比赛小区";}
        else if(SER=="north" && PD=="pd3_41"){iStatePD_name_text="网通比赛小区";}
        else if(PD=="pd4_1"){iStatePD_name_text="测试小区1";}
        else if(PD=="pd4_2"){iStatePD_name_text="测试小区2";}
        else if(PD=="pd4_3"){iStatePD_name_text="测试小区3";}
        else if(PD=="pd4_4"){iStatePD_name_text="测试小区4";}
        else if(PD=="pd4_5"){iStatePD_name_text="测试小区5";}
        else if(PD=="pd4_6"){iStatePD_name_text="测试小区6";}
        else if(PD=="pd4_7"){iStatePD_name_text="测试小区7";}
        else if(PD=="pd4_8"){iStatePD_name_text="测试小区8";}
        
        // 文字首字left、每个字间隔add、非汉字（数字符号）width变小
        let iStatePD_name_text_left;
        let iStatePD_name_text_add;
        // let iStatePD_number_width;
        // 文字长度：第一个字35+6%，间隔1.5%。
        iStatePD_name_text_left = 41;iStatePD_name_text_add = 1.5;
        for (var j=0; j < iStatePD_name_text.length; j++) {
            // 设定img前端标签
            var iStatePD_name_text_img = document.createElement('img');
            iStatePD_name_text_img.id = "iStatePD_name_text";
            iStatePD_name_text_img.src = "../../ui/font/"+iStatePD_name_text[j]+".png";
            // img标签嵌入div标签
            document.getElementById('iState').appendChild(iStatePD_name_text_img);
            // 判断是否为汉字：true是汉字则间隔1.5%，false非汉字（数字符号）则间隔0.7%，且每个数字宽度0.6%……
            var cn=(/[\u4e80-\u9fa5]/g).test(iStatePD_name_text[j]); //这是判断是否为汉字的正则表达式。
            // console.log(cn);
            if(cn==true){iStatePD_name_text_add = 1.5}
            // 特殊汉字被识别为非汉字
            if(iStatePD_name_text[j]=="上" || iStatePD_name_text[j]=="东" || iStatePD_name_text[j]=="专" || iStatePD_name_text[j]=="丁"){iStatePD_name_text_add = 1.5}
            else if(cn==false){iStatePD_name_text_add = 0.7;iStatePD_name_text_img.style.width = 0.6+"%";
                // ……top往下0.3%（原top:42.3%）、height往上0.5%（原height:1.8%）。
                iStatePD_name_text_img.style.top = 42.7+"%";iStatePD_name_text_img.style.height = 1.3+"%";}
            iStatePD_name_text_img.style.left = iStatePD_name_text_left+"%";
            iStatePD_name_text_left += iStatePD_name_text_add;
        }
    }
