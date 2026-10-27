/*!
 * Add community user tool links to IPInfo's infobox widget
 */
( function () {
	/**
	 * Equivalent to Skin::makeInternalOrExternalUrl in PHP.
	 *
	 * @param {string} name A URL or a page title
	 * @return {string} The URL unchanged if it starts with a known protocol, otherwise treated as a
	 *   page title and converted to a URL.
	 */
	function makeInternalOrExternalUrl( name ) {
		const protocols = new RegExp( '^(?:' + mw.config.get( 'wgUrlProtocols' ) + ')', 'i' );
		if ( protocols.test( name ) ) {
			return name;
		}
		const title = mw.Title.newFromText( name );
		return title ? title.getUrl() : '';
	}

	mw.hook( 'ext.ipinfo.infobox.widget' ).add( ( $info ) => {
		const contributionsUrl = mw.msg( 'ipinfo-global-contributions-url', mw.config.get( 'wgRelevantUserName' ) );
		const xToolsUrl = mw.msg( 'ipinfo-xtools-url', mw.config.get( 'wgRelevantUserName' ), mw.config.get( 'wgServerName' ) );

		$info.find( '[data-property="edits"]' )
			.append( $( '<div>' )
				.addClass( 'ext-ipinfo-contribution-links' )
				.append( $( '<a>' )
					.attr( 'href', makeInternalOrExternalUrl( contributionsUrl ) )
					.text( mw.msg( 'ipinfo-global-contributions-url-label' ) ) ) );
		$info.find( '[data-property="edits"]' )
			.append( $( '<div>' )
				.addClass( 'ext-ipinfo-contribution-links' )
				.append( $( '<a>' )
					.attr( 'href', makeInternalOrExternalUrl( xToolsUrl ) )
					.text( mw.msg( 'ipinfo-xtools-url-label' ) ) ) );
	} );

}() );
