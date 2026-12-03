"use strict";

// CVE-2015-9251: a cross-domain response served as script runs only when the caller asks for
// dataType "script". Upstream's cases in test/unit/ajax.js need a browser and PHP; this file
// answers through a stub transport instead.
var assert = require( "assert" );

require( "jsdom" ).env( "", function( errors, window ) {
	assert.ifError( errors );

	var jQuery = require( "../../dist/jquery.js" )( window ),
		ran = global.__cve20159251 = { count: 0 },
		body = "this.__cve20159251.count++;";

	jQuery.ajaxTransport( "+script +*", function() {
		return {
			send: function( headers, complete ) {
				complete( 200, "OK", { text: body }, "Content-Type: text/javascript\r\n" );
			},
			abort: function() {}
		};
	} );

	function request( options, expected, what ) {
		var before = ran.count,
			succeeded = false;
		jQuery.ajax( jQuery.extend( { url: "http://example.com/data.js" }, options ) )
			.done( function() {
				succeeded = true;
			} );
		assert( succeeded, what + ": the request succeeds" );
		assert.strictEqual( ran.count - before, expected, what );
	}

	request( { crossDomain: true }, 0,
		"a cross-domain script response without dataType is not executed" );
	request( { crossDomain: true, dataType: "script" }, 1,
		"a cross-domain response with dataType script is executed" );
	request( { crossDomain: false }, 1,
		"a same-origin script response without dataType is still executed" );
} );
