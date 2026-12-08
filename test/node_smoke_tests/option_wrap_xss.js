"use strict";

// CVE-2020-11023: upstream's own test (test/unit/support.js) needs a browser; this file runs the advisory's case in Node.
var assert = require( "assert" );

require( "jsdom" ).env( "", function( errors, window ) {
	assert.ifError( errors );

	var jQuery = require( "../../dist/jquery.js" )( window ),
		html = "<option><style></option></select><img src=x onerror=alert(1)></style>",
		div = jQuery( "<div></div>" ).append( html );

	assert.strictEqual( div.children( "option" ).length, 1, "the option is parsed where it is inserted, not inside a select" );
	assert.strictEqual( div.find( "img" ).length, 0, "the img stays text inside the style element" );
} );
