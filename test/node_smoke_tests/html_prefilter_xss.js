"use strict";

// CVE-2020-11022: upstream's fix has no case of its own and its QUnit suite needs a browser; this file runs the advisory's case in Node.
var assert = require( "assert" );

require( "jsdom" ).env( "", function( errors, window ) {
	assert.ifError( errors );

	var jQuery = require( "../../dist/jquery.js" )( window ),
		html = "<style><style /><img src=x onerror=alert(1)>",
		div = jQuery( "<div></div>" ).html( html );

	assert.strictEqual( jQuery.htmlPrefilter( html ), html, "htmlPrefilter leaves the markup as passed" );
	assert.strictEqual( div.find( "img" ).length, 0, "the img stays text inside the style element" );
} );
