"use strict";

// CVE-2019-11358: upstream's case in test/unit/core.js needs a browser; this file runs it in Node.
var assert = require( "assert" );

require( "jsdom" ).env( "", function( errors, window ) {
	assert.ifError( errors );

	var jQuery = require( "../../dist/jquery.js" )( window );

	jQuery.extend( true, {}, JSON.parse( "{\"__proto__\": {\"devMode\": true}}" ) );
	assert.ok( !( "devMode" in {} ), "Object.prototype not polluted" );
} );
