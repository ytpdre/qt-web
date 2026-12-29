/*!
 * jQuery Cookie Plugin
 * https://github.com/carhartl/jquery-cookie
 *
 * Copyright 2011, Klaus Hartl
 * Dual licensed under the MIT or GPL Version 2 licenses.
 * http://www.opensource.org/licenses/mit-license.php
 * http://www.opensource.org/licenses/GPL-2.0
 */
(function($) {
    $.cookie = function () {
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
        };
        var write = function (key, value, options) {
            options = set_options(options);

            if (options.domain) value += '; domain=' + options.domain;
            if (options.path) value += '; path=' + options.path;
            if (options.duration) {
                var date = new Date();
                date.setTime(date.getTime() + options.duration * 24 * 60 * 60 * 1000);
                value += '; expires=' + date.toGMTString();
            }
            if (options.secure) value += '; secure';
            options.document.cookie = key + '=' + value;
        };
        var read = function (key) {
            var options = set_options();
            var value = options.document.cookie.match('(?:^|;)\\s*' + key.replace(/([-.*+?^${}()|[\]\/\\])/g, '\\$1') + '=([^;]*)');
            return (value) ? decodeURIComponent(value[1]) : null;
        };
        var clear = function (key, options) {
            var options = set_options(options);
            options.duration = -1;
            write(key, '', options);
        };
        return {
            'write': write,
            'read': read,
            'clear': clear
        };
    }();
})(jQuery);