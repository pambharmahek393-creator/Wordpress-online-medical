( function( $ ) {

	/**
	 * Sanitize icon markup before injecting it into the DOM.
	 *
	 * The nav-menu toggle/close icons are read from data-* attributes and
	 * rendered as HTML. Only Font Awesome <i> and inline SVG icons are
	 * legitimate here, so every other element — and every event handler or
	 * URL-bearing attribute — is stripped to prevent DOM-based XSS.
	 *
	 * Parsing happens inside a <template>, whose content is inert: images do
	 * not load and scripts do not run, so no payload fires during sanitization.
	 *
	 * @since 2.9.2
	 * @param {string} markup Raw icon markup from a data attribute.
	 * @return {string} Sanitized markup safe to pass to jQuery .html().
	 */
	function hfe_sanitize_icon_html( markup ) {
		if ( 'string' !== typeof markup || '' === markup ) {
			return '';
		}

		// Icon-only elements: basic shapes plus the paint/structural elements
		// (gradients, clip paths, masks, patterns, markers) that multi-colour
		// SVG icons rely on. All of these are non-scriptable and hold no text
		// content. Deliberately excludes elements with special parsing
		// (RCDATA/RAWTEXT such as <title>, <desc>, <text>, <style>, <textarea>)
		// to avoid mutation-XSS on the re-parse done by jQuery .html().
		var allowed_tags = [
			'I', 'SPAN', 'SVG', 'PATH', 'G', 'DEFS', 'SYMBOL',
			'CIRCLE', 'ELLIPSE', 'LINE', 'POLYLINE', 'POLYGON', 'RECT',
			'LINEARGRADIENT', 'RADIALGRADIENT', 'STOP', 'CLIPPATH', 'MASK', 'PATTERN', 'MARKER'
		];

		var template = document.createElement( 'template' );
		template.innerHTML = markup;

		Array.prototype.slice.call( template.content.querySelectorAll( '*' ) ).forEach( function( node ) {
			// Drop anything that is not an allowed icon element.
			if ( -1 === allowed_tags.indexOf( node.tagName.toUpperCase() ) ) {
				if ( node.parentNode ) {
					node.parentNode.removeChild( node );
				}
				return;
			}

			// Strip event handlers and URL/style attributes on the kept elements.
			Array.prototype.slice.call( node.attributes ).forEach( function( attr ) {
				var name = attr.name.toLowerCase();
				if (
					0 === name.indexOf( 'on' ) ||
					'src' === name ||
					'href' === name ||
					'xlink:href' === name ||
					'style' === name ||
					'formaction' === name ||
					// Icons are decorative (aria-hidden); the toggle is the tab stop.
					// Also fixes pages whose cached markup still carries tabindex.
					'tabindex' === name
				) {
					node.removeAttribute( attr.name );
				}
			} );
		} );

		return template.innerHTML;
	}

	/**
	* Search widget JS
	*/

	var WidgethfeSearchButton = function( $scope, $ ){

		if ( 'undefined' == typeof $scope )
			return;

			var $input = $scope.find( "input.hfe-search-form__input" );
			var $clear = $scope.find( "button#clear" );
			var $clear_with_button = $scope.find( "button#clear-with-button" );
			var $search_button = $scope.find( ".hfe-search-submit" );
			var $toggle_search = $scope.find( ".hfe-search-icon-toggle input" );

		$scope.find( '.hfe-search-icon-toggle' ).on( 'click', function( ){
			$scope.find( ".hfe-search-form__input" ).trigger( 'focus' );						
		});	
		
		$scope.find( ".hfe-search-form__input" ).on( 'focus', function(){
			$scope.find( ".hfe-search-button-wrapper" ).addClass( "hfe-input-focus" );
		});

		$scope.find( ".hfe-search-form__input" ).blur( function() {
			$scope.find( ".hfe-search-button-wrapper" ).removeClass( "hfe-input-focus" );
		});
  		   

		$search_button.on( 'touchstart click', function(){
			$input.submit();
		});

		$toggle_search.css( 'padding-right', $toggle_search.next().outerWidth() + 'px' );

	
		$input.on( 'keyup', function(){
			$clear.style = (this.value.length) ? $clear.css('visibility','visible'): $clear.css('visibility','hidden');
			$clear_with_button.style = (this.value.length) ? $clear_with_button.css('visibility','visible'): $clear_with_button.css('visibility','hidden');
			$clear_with_button.css( 'right', $search_button.outerWidth() + 'px' );
		});

		$clear.on("click",function(){
			this.style = $clear.css('visibility','hidden');
			$input.value = "";
		});
		$clear_with_button.on("click",function(){
			this.style = $clear_with_button.css('visibility','hidden');
			$input.value = "";
		});
		
	};
		/**
	 * Nav Menu handler Function.
	 *
	 */
	var WidgethfeNavMenuHandler = function( $scope, $ ) {

		if ( 'undefined' == typeof $scope )
			return;
		
		var id = $scope.data( 'id' );
		var wrapper = $scope.find('.elementor-widget-hfe-nav-menu ');		
		var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );
		var flyout_data = $( '.elementor-element-' + id + ' .hfe-flyout-wrapper' ).data( 'flyout-class' );
		var last_item = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'last-item' );
		var last_item_flyout = $( '.elementor-element-' + id + ' .hfe-flyout-wrapper' ).data( 'last-item' );

		var menu_items_links        = $( '.elementor-element-' + id + ' .hfe-nav-menu nav li a' );
		var menu_items_links_flyout = $( '.elementor-element-' + id + ' .hfe-flyout-wrapper li a' );
		if (menu_items_links.length > 0) {
			_handle_current_menu_item_class( menu_items_links );
		}

		if (menu_items_links_flyout.length > 0) {
			_handle_current_menu_item_class( menu_items_links_flyout );
		}

		$( 'div.hfe-has-submenu-container' ).removeClass( 'sub-menu-active' );

		_toggleClick( id );

		_handlePolylangSwitcher( $scope );

		_handleSinglePageMenu( id, layout );

		if( 'horizontal' !== layout ){

			_eventClick( id );
		}else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches ) {

			_eventClick( id );
		}else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {

			_eventClick( id );
		}

		// Delegated from the widget so _toggleClick()'s .off( 'click keyup' ) on the trigger can't unbind it.
		$( '.elementor-element-' + id ).off( 'click.hfeFlyout keyup.hfeFlyout' ).on( 'click.hfeFlyout keyup.hfeFlyout', '.hfe-flyout-trigger', function( e ) {

			if ( 'keyup' === e.type && ! _isActivationKey( e ) ) {
				return;
			}

			_openMenu( id, 'keyup' === e.type );
		} ).on( 'click.hfeFlyout keyup.hfeFlyout', '.hfe-flyout-close', function( e ) {

			if ( 'keyup' === e.type && ! _isActivationKey( e ) ) {
				return;
			}

			_closeMenu( id );
			$( '.elementor-element-' + id + ' .hfe-flyout-trigger' ).trigger( 'focus' );
		} );

		// Space would scroll the page before keyup fires.
		$( '.elementor-element-' + id ).off( 'keydown.hfeSpace' ).on( 'keydown.hfeSpace', '.hfe-flyout-trigger, .hfe-flyout-close, .hfe-nav-menu__toggle, div.hfe-has-submenu-container', function( e ) {

			if ( ' ' === e.key || 'Spacebar' === e.key ) {
				e.preventDefault();
			}
		} );

		// Escape closes an open flyout or dropdown and returns focus to its toggle.
		$( document ).off( 'keydown.hfeNavEsc' + id ).on( 'keydown.hfeNavEsc' + id, function( e ) {

			if ( 'Escape' !== e.key && 'Esc' !== e.key ) {
				return;
			}

			var $flyout = $( '.elementor-element-' + id + ' .hfe-side.hfe-flyout-show' );

			if ( $flyout.length ) {
				_closeMenu( id );
				$( '.elementor-element-' + id + ' .hfe-flyout-trigger' ).trigger( 'focus' );
				return;
			}

			// Close the innermost open submenu first; the next Escape closes the dropdown.
			if ( _escapeSubmenu( id ) ) {
				e.preventDefault();
				return;
			}

			var $toggle = $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle.hfe-active-menu' ).not( '.hfe-flyout-trigger' );

			if ( $toggle.length ) {
				$toggle.trigger( 'click' ).trigger( 'focus' );
			}
		} );

		$( '.elementor-element-' + id + ' .hfe-flyout-overlay' ).off( 'click' ).on( 'click', function() {

			_closeMenu( id );
		} );	


		$scope.find( '.sub-menu' ).each( function() {

			var parent = $( this ).closest( '.menu-item' );

			$scope.find( parent ).addClass( 'parent-has-child' );
			$scope.find( parent ).removeClass( 'parent-has-no-child' );
		});

		if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
			$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().addClass( 'hfe-button-wrapper elementor-widget-button' );
			$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).addClass( 'elementor-button' );			
		}

		_borderClass( id );	

		$( window ).on( 'resize', function(){ 

			if( 'horizontal' !== layout ) {

				_eventClick( id );
			}else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches ) {

				_eventClick( id );
			}else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {

				_eventClick( id );
			}

			if( 'horizontal' == layout && window.matchMedia( "( min-width: 977px )" ).matches){

				$( '.elementor-element-' + id + ' div.hfe-has-submenu-container' ).next().css( 'position', 'absolute');	
			}

			if( 'expandible' == layout || 'flyout' == layout ){

				_toggleClick( id );
			}else if ( 'vertical' == layout || 'horizontal' == layout ) {
				if( window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))){

					_toggleClick( id );					
				}else if ( window.matchMedia( "( max-width: 1024px )" ).matches && $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {
					
					_toggleClick( id );
				}else{
					var $toggle = $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' );
					var $nextElement = $toggle.next();
					if( $nextElement.length ){
						if ( $toggle.hasClass( 'hfe-active-menu-full-width' ) ) {
							// Full-width dropdown left open while crossing the breakpoint:
							// the nav stays position:absolute, so size it to its parent.
							$nextElement.css( 'width', $nextElement.parent().width() + 'px' );
							$nextElement.css( 'left', '0' );
						} else {
							// In-flow nav: a fixed pixel width would pin it inside flex
							// rows and stop it shrinking on later resizes.
							$nextElement.css( { 'width': '', 'left': '' } );
						}
					}
				}
			}

			_borderClass( id );	

		});

        // Acessibility functions

		// Disclosure buttons, not menus: aria-haspopup makes Safari/VoiceOver treat them as
		// pop-up buttons and skip the expanded/collapsed state. Removed here too for cached markup.
  		$scope.find( '.parent-has-child .hfe-has-submenu-container, .parent-has-child .hfe-has-submenu-container a' ).removeAttr( 'aria-haspopup' );
  		$scope.find( '.parent-has-child .hfe-has-submenu-container a').attr( 'aria-expanded', 'false' );

		// The submenu arrow is an icon-font glyph inside the link; hide it so it isn't read out.
		$scope.find( '.hfe-menu-toggle' ).attr( 'aria-hidden', 'true' );

		var hef_navmenu_toggle = $scope.find( '.hfe-nav-menu__toggle' );
		hef_navmenu_toggle.removeAttr( 'aria-haspopup' );
		hef_navmenu_toggle.attr( 'aria-expanded', 'false' );

		// The toggle is labelled by aria-label; its icon is decorative.
		hef_navmenu_toggle.find( 'i, svg' ).attr( 'aria-hidden', 'true' );

		// Keep aria-expanded in step with submenus shown by CSS hover.
		$scope.off( 'mouseenter.hfeNavHover mouseleave.hfeNavHover' )
			.on( 'mouseenter.hfeNavHover', 'li.parent-has-child', function() {
				var item = this;

				if ( ! _isHoverMode( id ) ) {
					return;
				}

				// Let the hover transition start before reading the computed style.
				setTimeout( function() {
					var $item = $( item );
					var $sub  = $item.children( '.sub-menu' );

					if ( $sub.length && item.matches( ':hover' ) && 'hidden' !== window.getComputedStyle( $sub[0] ).visibility ) {
						_setSubmenuExpanded( $item, true );
					}
				}, 50 );
			} )
			.on( 'mouseleave.hfeNavHover', 'li.parent-has-child', function() {
				var $item = $( this );
				var $sub  = $item.children( '.sub-menu' );

				// Undo an Escape dismissal unless a click/keyboard open replaced it.
				if ( $item.data( 'hfe-esc-dismissed' ) ) {
					$item.removeData( 'hfe-esc-dismissed' );

					if ( $sub.length && 'hidden' === $sub[0].style.visibility ) {
						$sub.css( { 'visibility': '', 'opacity': '' } );
					}
				}

				if ( _isHoverMode( id ) && ! _isSubmenuScriptOpen( $item ) ) {
					_setSubmenuExpanded( $item, false );
				}
			} );

  		// End of accessibility functions

		$( document ).trigger( 'hfe_nav_menu_init', id );

		// Add keyboard navigation for expandable menu
		if ( 'expandible' === layout ) {
			$( '.elementor-element-' + id + ' nav' ).on( 'keydown', function(e) {
				var $menuItems = _getExpandibleFocusTargets( $( this ) );
				var $currentElement = $( document.activeElement );
				var $currentContainer = $currentElement.closest( 'div.hfe-has-submenu-container' );

				// A link inside a parent item's container maps to that container's slot.
				if ( $currentContainer.length && $.contains( this, $currentContainer[0] ) ) {
					$currentElement = $currentContainer;
				}

				var currentIndex = $menuItems.index( $currentElement );

				switch( e.key ) {
					case 'Escape': // Escape key - close menu
						$( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).trigger( 'click' );
						$( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).focus();
						e.preventDefault();
						break;
					case 'ArrowDown': // Down arrow
						if ( currentIndex < $menuItems.length - 1 ) {
							$menuItems.eq( currentIndex + 1 ).focus();
						}
						e.preventDefault();
						break;
					case 'ArrowUp': // Up arrow
						if ( currentIndex > 0 ) {
							$menuItems.eq( currentIndex - 1 ).focus();
						}
						e.preventDefault();
						break;
					case 'Home': // Home key - first item
						if ( $menuItems.length ) {
							$menuItems.first().focus();
							e.preventDefault();
						}
						break;
					case 'End': // End key - last item
						if ( $menuItems.length ) {
							$menuItems.last().focus();
							e.preventDefault();
						}
						break;
					case 'Tab': // Tab key
						// Let default tab behavior work but close menu when tabbing out
						if ( e.shiftKey && currentIndex === 0 ) {
							// Shift+Tab on first item - close menu
							setTimeout(function() {
								if ( !$( '.elementor-element-' + id + ' nav' ).find( ':focus' ).length ) {
									$( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).trigger( 'click' );
								}
							}, 10);
						} else if ( !e.shiftKey && currentIndex === $menuItems.length - 1 ) {
							// Tab on last item - close menu
							setTimeout(function() {
								if ( !$( '.elementor-element-' + id + ' nav' ).find( ':focus' ).length ) {
									$( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).trigger( 'click' );
								}
							}, 10);
						}
						break;
				}
			});
		}

		$( '.elementor-element-' + id + ' div.hfe-has-submenu-container' ).on( 'keyup', function(e){

			var $this = $( this );

			// Handle Enter and Space keys for submenu toggle
			if ( _isActivationKey( e ) ) {
				e.preventDefault();
				e.stopPropagation();
			} else {
				return; // Only handle Enter and Space keys
			}

		  	if( $this.parent().hasClass( 'menu-active' ) ) {

		  		// Hide this item's own submenu too, not just the siblings' ones.
		  		_closeSubmenu( $this.parent(), id );

		  		// Close the siblings the same way the open branch does. Forcing
		  		// inline `visibility: hidden` on them stopped hover opening them.
		  		_closeSubmenu( $this.parent().siblings( 'li.parent-has-child' ), id );

		  		// In hover mode _closeSubmenu() clears the inline styles, so the CSS
		  		// :hover rule shows a submenu under the pointer again while it reads
		  		// aria-expanded false. Hide those the way Escape does; mouseleave
		  		// clears them, so hover still works afterwards.
		  		if ( _isHoverMode( id ) ) {
		  			$this.parent().find( 'li.parent-has-child' ).addBack().filter( function() {
		  				return this.matches( ':hover' );
		  			} ).each( function() {
		  				$( this ).children( '.sub-menu' ).css( { 'visibility': 'hidden', 'opacity': '0' } );
		  				$( this ).data( 'hfe-esc-dismissed', true );
		  			} );
		  		}
			}else {

				// Close every sibling's submenu, not just the adjacent ones.
				_closeSubmenu( $this.parent().siblings( 'li.parent-has-child' ), id );

				event.preventDefault();

				$this.parent().addClass( 'menu-active' );

				if( 'horizontal' !== layout ){
					$this.addClass( 'sub-menu-active' );	
				}
				
				$this.find( 'a' ).attr( 'aria-expanded', 'true' );
				$this.attr( 'aria-expanded', 'true' );

				$this.next().css( { 'visibility': 'visible', 'opacity': '1', 'height': 'auto' } );

				if ( 'horizontal' !== layout ) {
						
		  			$this.next().css( 'position', 'relative');			
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
										
  					$this.next().css( 'position', 'relative');		  					
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {
					
  					if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {

  						$this.next().css( 'position', 'relative');	
  					} else if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-none') ) {
  						
  						$this.next().css( 'position', 'absolute');	
  					}
  				}		
			}
		});

		$( '.elementor-element-' + id + ' li.menu-item' ).on( 'keyup', function(e){
			var $this = $( this );

			// Focus moved to this item: close every sibling's submenu, not just the
			// adjacent ones. Clearing `menu-active` on all siblings while hiding only
			// the adjacent ones left far submenus open but marked closed, so the next
			// Enter on them "opened" an open submenu (Home/End jumps in Expanded).
			_closeSubmenu( $this.siblings( 'li.parent-has-child' ), id );
	  		$this.siblings().removeClass( 'menu-active' );
		  		
		});
	};

	/**
	 * Get the focusable items of an Expanded layout menu, in visual order.
	 *
	 * Parent items take focus on their `div.hfe-has-submenu-container`
	 * (role="button"), plain items on their link. Items inside closed
	 * submenus stay in the layout (the `ul.sub-menu` is hidden with inline
	 * `visibility: hidden` and `height: 0`), so they are filtered out by
	 * the computed visibility of their submenu lists.
	 *
	 * @since 2.9.10
	 * @param {jQuery} $nav The expanded menu `nav` element.
	 * @return {jQuery} Focus targets the arrow keys move between.
	 */
	function _getExpandibleFocusTargets( $nav ) {
		return $nav.find( 'li' ).map( function() {
			var $target = $( this ).children( 'div.hfe-has-submenu-container' );

			if ( ! $target.length ) {
				$target = $( this ).children( 'a' );
			}

			return $target.get( 0 );
		} ).filter( function() {
			if ( ! $( this ).is( ':visible' ) ) {
				return false;
			}

			// Read visibility off the submenu lists, not the item: links animate
			// visibility (transition: all) and read as hidden right after opening.
			return ! $( this ).parents( 'ul.sub-menu' ).filter( function() {
				return 'hidden' === window.getComputedStyle( this ).visibility;
			} ).length;
		} );
	}

	function _handle_current_menu_item_class( layout_links ) {
		layout_links.each(
			function () {
				var $this = $( this );
				if ($this.is( '[href*="#"]' )) {
					var menu_item_parent = $this.parent();
					menu_item_parent.removeClass( 'current-menu-item current-menu-ancestor' );
					$this.click(
						function () {
							var current_index  = menu_item_parent.index(),
								parent_element = $this.closest( 'ul' );
							parent_element.find( 'li' ).not( ':eq(' + current_index + ')' ).removeClass( 'current-menu-item current-menu-ancestor' );
							menu_item_parent.addClass( 'current-menu-item current-menu-ancestor' );
						}
					)
				}
			}
		);
	}

	/**
	 * Enter or Space. The Space key's value is " " ("Spacebar" in old browsers).
	 */
	function _isActivationKey( e ) {
		return 'Enter' === e.key || ' ' === e.key || 'Spacebar' === e.key;
	}

	/**
	 * Whether a submenu was opened by click or keyboard. Every script path that
	 * opens one sets an inline `visibility: visible` on it; hover uses CSS only.
	 *
	 * @since 2.9.10
	 * @param {jQuery} $item The parent `li.parent-has-child`.
	 * @return {boolean}
	 */
	function _isSubmenuScriptOpen( $item ) {
		var $sub = $item.children( '.sub-menu' );

		return $sub.length > 0 && 'visible' === $sub[0].style.visibility;
	}

	/**
	 * Whether the menu shows submenus on CSS hover (desktop horizontal layout,
	 * not collapsed into the responsive dropdown).
	 *
	 * @since 2.9.10
	 * @param {number|string} id Widget ID.
	 * @return {boolean}
	 */
	function _isHoverMode( id ) {
		var $widget = $( '.elementor-element-' + id );

		return 'horizontal' === $widget.find( '.hfe-nav-menu' ).data( 'layout' ) && ! $widget.find( 'nav' ).hasClass( 'hfe-dropdown' );
	}

	/**
	 * Set aria-expanded on a parent item's control and link.
	 *
	 * @since 2.9.10
	 * @param {jQuery}  $item    The parent `li.parent-has-child`.
	 * @param {boolean} expanded New state.
	 */
	function _setSubmenuExpanded( $item, expanded ) {
		var value = expanded ? 'true' : 'false';

		$item.children( 'div.hfe-has-submenu-container' ).attr( 'aria-expanded', value ).find( 'a' ).first().attr( 'aria-expanded', value );
	}

	/**
	 * Close a click/keyboard-opened submenu and any open submenus inside it.
	 *
	 * In hover mode the inline styles are cleared rather than forced hidden, so
	 * the CSS hover rule keeps working for the mouse afterwards.
	 *
	 * @since 2.9.10
	 * @param {jQuery}        $item The parent `li.parent-has-child`.
	 * @param {number|string} id    Widget ID.
	 */
	function _closeSubmenu( $item, id ) {
		var $items = $item.add( $item.find( 'li.parent-has-child' ) );
		var $subs  = $items.children( '.sub-menu' );

		$items.removeClass( 'menu-active' );
		$items.children( 'div.hfe-has-submenu-container' ).removeClass( 'menu-active sub-menu-active' );
		$subs.removeClass( 'sub-menu-open' );

		if ( _isHoverMode( id ) ) {
			// Leave submenus Escape hid under the pointer hidden; mouseleave
			// clears them. One reopened by keyboard since then closes normally.
			$subs.filter( function() {
				return ! ( $( this ).parent().data( 'hfe-esc-dismissed' ) && 'hidden' === this.style.visibility );
			} ).css( { 'visibility': '', 'opacity': '', 'height': '' } );
		} else {
			$subs.css( { 'visibility': 'hidden', 'opacity': '0', 'height': '0' } );
		}

		$items.each( function() {
			_setSubmenuExpanded( $( this ), false );
		} );
	}

	/**
	 * Close the open submenus nested inside a parent item whose own submenu is
	 * being closed. A nested `ul.sub-menu` with inline `visibility: visible`
	 * stays visible (and clickable) inside a hidden parent, over the items below.
	 *
	 * @since 2.9.10
	 * @param {jQuery}        $item The parent `li.parent-has-child` being closed.
	 * @param {number|string} id    Widget ID.
	 */
	function _closeNestedSubmenus( $item, id ) {
		_closeSubmenu( $item.find( 'li.parent-has-child' ), id );
	}

	/**
	 * Escape handling for submenus. Closes the innermost click/keyboard-opened
	 * submenu around the focus (returning focus to its parent item), and hides
	 * any submenu shown by mouse hover until the pointer leaves it (WCAG 1.4.13).
	 *
	 * @since 2.9.10
	 * @param {number|string} id Widget ID.
	 * @return {boolean} True when a submenu was closed or dismissed.
	 */
	function _escapeSubmenu( id ) {
		var $widget = $( '.elementor-element-' + id );
		var active  = document.activeElement;
		var handled = false;

		if ( active && $.contains( $widget[0], active ) ) {
			var $open = $( active ).parents( 'li.parent-has-child' ).filter( function() {
				return $.contains( $widget[0], this ) && _isSubmenuScriptOpen( $( this ) );
			} ).first();

			if ( $open.length ) {
				var focus_was_inside = $.contains( $open.children( '.sub-menu' )[0], active );

				_closeSubmenu( $open, id );

				if ( focus_was_inside ) {
					$open.children( 'div.hfe-has-submenu-container' ).trigger( 'focus' );
				}

				handled = true;
			}
		}

		if ( _isHoverMode( id ) ) {
			$widget.find( 'li.parent-has-child' ).each( function() {
				var $item = $( this );
				var $sub  = $item.children( '.sub-menu' );

				if ( ! $sub.length || ! this.matches( ':hover' ) || _isSubmenuScriptOpen( $item ) ) {
					return;
				}

				if ( 'hidden' === window.getComputedStyle( $sub[0] ).visibility ) {
					return;
				}

				// Hidden until mouseleave clears it (see the hover handlers).
				$sub.css( { 'visibility': 'hidden', 'opacity': '0' } );
				$item.data( 'hfe-esc-dismissed', true );
				_setSubmenuExpanded( $item, false );
				handled = true;
			} );
		}

		return handled;
	}

	function _openMenu( id, from_keyboard ) {

		var flyout_content = $( '#hfe-flyout-content-id-' + id );
		var layout = $( '#hfe-flyout-content-id-' + id ).data( 'layout' );
		var layout_type = $( '#hfe-flyout-content-id-' + id ).data( 'flyout-type' );
		var wrap_width = flyout_content.width() + 'px';
		var container = $( '.elementor-element-' + id + ' .hfe-flyout-container .hfe-side.hfe-flyout-' + layout );

		$( '.elementor-element-' + id + ' .hfe-flyout-overlay' ).fadeIn( 100 );

		if( 'left' == layout ) {

			$( 'body' ).css( 'margin-left' , '0' );
			container.css( 'left', '0' );

			if( 'push' == layout_type ) {

				$( 'body' ).addClass( 'hfe-flyout-animating' ).css({ 
					position: 'absolute',
					width: '100%',
					'margin-left' : wrap_width,
					'margin-right' : 'auto'
				});
			}	

			container.addClass( 'hfe-flyout-show' );	
		} else {

			$( 'body' ).css( 'margin-right', '0' );
			container.css( 'right', '0' );

			if( 'push' == layout_type ) {

				$( 'body' ).addClass( 'hfe-flyout-animating' ).css({ 
					position: 'absolute',
					width: '100%',
					'margin-left' : '-' + wrap_width,
					'margin-right' : 'auto',
				});
			}

			container.addClass( 'hfe-flyout-show' );
		}

		$( '.elementor-element-' + id + ' .hfe-flyout-trigger' ).attr( 'aria-expanded', 'true' );

		if ( from_keyboard ) {
			setTimeout( function() {
				flyout_content.find( 'li:first-child > a, li:first-child a' ).first().trigger( 'focus' );
			}, 100 );
		}
	}

	function _closeMenu( id ) {

		var flyout_content = $( '#hfe-flyout-content-id-' + id );
		var layout    = $( '#hfe-flyout-content-id-' + id ).data( 'layout' );
		var wrap_width = flyout_content.width() + 'px';
		var layout_type = $( '#hfe-flyout-content-id-' + id ).data( 'flyout-type' );
		var container = $( '.elementor-element-' + id + ' .hfe-flyout-container .hfe-side.hfe-flyout-' + layout );

		$( '.elementor-element-' + id + ' .hfe-flyout-overlay' ).fadeOut( 100 );	

		if( 'left' == layout ) {

			container.css( 'left', '-' + wrap_width );

			if( 'push' == layout_type ) {

				$( 'body' ).css({ 
					position: '',
					'margin-left' : '',
					'margin-right' : '',
				});

				setTimeout( function() {
					$( 'body' ).removeClass( 'hfe-flyout-animating' ).css({ 
						width: '',
					});
				});
			}	

			container.removeClass( 'hfe-flyout-show' );					
		} else {
			container.css( 'right', '-' + wrap_width );
			
			if( 'push' == layout_type ) {

				$( 'body' ).css({
					position: '',
					'margin-right' : '',
					'margin-left' : '',
				});

				setTimeout( function() {
					$( 'body' ).removeClass( 'hfe-flyout-animating' ).css({ 
						width: '',
					});
				});
			}
			container.removeClass( 'hfe-flyout-show' );
		}

		$( '.elementor-element-' + id + ' .hfe-flyout-trigger' ).removeClass( 'hfe-active-menu' ).attr( 'aria-expanded', 'false' );
	}

	function _eventClick( id ){

		var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );

		$( '.elementor-element-' + id + ' div.hfe-has-submenu-container' ).off( 'click' ).on( 'click', function( event ) {

			var $this = $( this );

			if( $( '.elementor-element-' + id ).hasClass( 'hfe-link-redirect-child' ) ) {

				if( $this.hasClass( 'sub-menu-active' ) ) {

					if( ! $this.next().hasClass( 'sub-menu-open' ) ) {

						$this.attr( 'aria-expanded', 'false' ).find( 'a' ).attr( 'aria-expanded', 'false' );

						if( 'horizontal' !== layout ){

							event.preventDefault();

							$this.next().css( 'position', 'relative' );	
						} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
							
							event.preventDefault();

							$this.next().css( 'position', 'relative' );	
						} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches && ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
							
							event.preventDefault();	

							$this.next().css( 'position', 'relative' );	
						}	
					
						$this.removeClass( 'sub-menu-active' );
						$this.nextAll('.sub-menu').removeClass( 'sub-menu-open' );
						$this.nextAll('.sub-menu').css( { 'visibility': 'hidden', 'opacity': '0', 'height': '0' } );
						$this.nextAll('.sub-menu').css( { 'transition': 'none'} );
						_closeNestedSubmenus( $this.parent(), id );
					} else{

						$this.attr( 'aria-expanded', 'false' ).find( 'a' ).attr( 'aria-expanded', 'false' );
						
						$this.removeClass( 'sub-menu-active' );
						$this.nextAll('.sub-menu').removeClass( 'sub-menu-open' );
						$this.nextAll('.sub-menu').css( { 'visibility': 'hidden', 'opacity': '0', 'height': '0' } );
						$this.nextAll('.sub-menu').css( { 'transition': 'none'} );
						_closeNestedSubmenus( $this.parent(), id );

						if ( 'horizontal' !== layout ){

							$this.next().css( 'position', 'relative' );
						} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
							
							$this.next().css( 'position', 'relative' );	
							
						} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches && ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
							
							$this.next().css( 'position', 'absolute' );				
						}	  								
					}		  											
				} else {

					$this.attr( 'aria-expanded', 'true' ).find( 'a' ).attr( 'aria-expanded', 'true' );
					if ( 'horizontal' !== layout ) {
						
						event.preventDefault();
						$this.next().css( 'position', 'relative');			
					} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
						
						event.preventDefault();
						$this.next().css( 'position', 'relative');		  					
					} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {
						event.preventDefault();

						if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {

							$this.next().css( 'position', 'relative');	
						} else if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-none') ) {
							
							$this.next().css( 'position', 'absolute');	
						}
					}	
							
					$this.addClass( 'sub-menu-active' );
					$this.nextAll('.sub-menu').addClass( 'sub-menu-open' );
					$this.nextAll('.sub-menu').css( { 'visibility': 'visible', 'opacity': '1', 'height': 'auto' } );
					$this.nextAll('.sub-menu').css( { 'transition': '0.3s ease'} );
				}
			}
		});

		$( '.elementor-element-' + id + ' .hfe-menu-toggle' ).off( 'click keyup' ).on( 'click keyup',function( event ) {

			var $this = $( this );

		  	if( $this.parent().parent().hasClass( 'menu-active' ) ) {

	  			event.preventDefault();

				$this.parent().parent().removeClass( 'menu-active' );
				$this.parent().parent().next().css( { 'visibility': 'hidden', 'opacity': '0', 'height': '0' } );
				_setSubmenuExpanded( $this.closest( 'li.menu-item' ), false );
				_closeNestedSubmenus( $this.closest( 'li.menu-item' ), id );

				if ( 'horizontal' !== layout ) {
						
		  			$this.parent().parent().next().css( 'position', 'relative');			
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
										
  					$this.parent().parent().next().css( 'position', 'relative');		  					
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {
					
  					if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {

  						$this.parent().parent().next().css( 'position', 'relative');	
  					} else if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-none') ) {
  						
  						$this.parent().parent().next().css( 'position', 'absolute');	
  					}
  				}
			}else { 

				event.preventDefault();

				$this.parent().parent().addClass( 'menu-active' );

				$this.parent().parent().next().css( { 'visibility': 'visible', 'opacity': '1', 'height': 'auto' } );
				_setSubmenuExpanded( $this.closest( 'li.menu-item' ), true );

				if ( 'horizontal' !== layout ) {
						
		  			$this.parent().parent().next().css( 'position', 'relative');			
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 767px )" ).matches && ($( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile'))) {
										
  					$this.parent().parent().next().css( 'position', 'relative');		  					
				} else if ( 'horizontal' === layout && window.matchMedia( "( max-width: 1024px )" ).matches ) {
					
  					if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {

  						$this.parent().parent().next().css( 'position', 'relative');	
  					} else if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-none') ) {
  						
  						$this.parent().parent().next().css( 'position', 'absolute');	
  					}
  				}		
			}
		});
	}

	function _borderClass( id ){

		var last_item = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'last-item' );
		var last_item_flyout = $( '.elementor-element-' + id + ' .hfe-flyout-wrapper' ).data( 'last-item' );
		var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );

		$( '.elementor-element-' + id + ' nav').removeClass('hfe-dropdown');

		if ( window.matchMedia( "( max-width: 767px )" ).matches ) {

			if( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') || $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet')){
				
				$( '.elementor-element-' + id + ' nav').addClass('hfe-dropdown');
				if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().removeClass( 'hfe-button-wrapper elementor-widget-button' );
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).removeClass( 'elementor-button' );	
				}	
			}else{
				
				$( '.elementor-element-' + id + ' nav').removeClass('hfe-dropdown');
				if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().addClass( 'hfe-button-wrapper elementor-widget-button' );
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).addClass( 'elementor-button' );	
				}
			}
		}else if ( window.matchMedia( "( max-width: 1024px )" ).matches ) {

			if( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') ) {
				
				$( '.elementor-element-' + id + ' nav').addClass('hfe-dropdown');
				if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().removeClass( 'hfe-button-wrapper elementor-widget-button' );
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).removeClass( 'elementor-button' );	
				}
			}else{
				
				$( '.elementor-element-' + id + ' nav').removeClass('hfe-dropdown');
				if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().addClass( 'hfe-button-wrapper elementor-widget-button' );
					$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).addClass( 'elementor-button' );
				}
			}
		}else {
			var $parent_element = $( '.elementor-element-' + id );
			$parent_element.find( 'nav').removeClass( 'hfe-dropdown' );
			if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
				$parent_element.find( 'li.menu-item:last-child a.hfe-menu-item' ).parent().addClass( 'hfe-button-wrapper elementor-widget-button' );
				$parent_element.find( 'li.menu-item:last-child a.hfe-menu-item' ).addClass( 'elementor-button' );
			}
		}

		var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );
		if( 'expandible' == layout ){
			if( ( 'cta' == last_item || 'cta' == last_item_flyout ) && 'expandible' != layout ){
				$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).parent().removeClass( 'hfe-button-wrapper elementor-widget-button' );
				$( '.elementor-element-' + id + ' li.menu-item:last-child a.hfe-menu-item' ).removeClass( 'elementor-button' );			
			}			
		}
	}

	function _toggleClick( id ){

		if ( $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).hasClass( 'hfe-active-menu-full-width' ) ){

			var $toggle = $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' );
			var $nextElement= $toggle.next();

			if( $nextElement.length ){
				$nextElement.css( 'left', '0' );
				
				var $section = $( '.elementor-element-' + id ).closest('.elementor-section, .e-con-boxed.e-parent, .e-con-full.e-parent');
				if ( $section.length ) {
					var width = $section.outerWidth();
					var sec_pos = $section.offset().left - $toggle.next().offset().left;
					$nextElement.css( 'width', width + 'px' );
					$nextElement.css( 'left', sec_pos + 'px' );
				}
			}
		}

		$( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' ).off( 'click keyup' ).on( 'click keyup', function( event ) {

			// Handle keyboard events properly
			if ( event.type === 'keyup' && ! _isActivationKey( event ) ) {
				return; // Only handle Enter and Space keys
			}

			// Prevent default for keyboard events to avoid scrolling
			if ( event.type === 'keyup' ) {
				event.preventDefault();
			}

			var $this = $( this );
			var $selector = $this.next();

			// Swapping the icon below replaces its markup; if focus was on the
			// icon it would drop to <body>, so remember to restore it.
			var had_focus = this === document.activeElement || $.contains( this, document.activeElement );

			if ( $this.hasClass( 'hfe-active-menu' ) ) {

				var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );
				var full_width = $selector.data( 'full-width' );
				var toggle_icon = $( '.elementor-element-' + id + ' nav' ).data( 'toggle-icon' );

				// Only swap the icon when the layout actually provides one. The
				// flyout layout omits data-toggle-icon/data-close-icon, so the
				// value is undefined there; passing it through would empty the
				// hamburger icon. See hfe_sanitize_icon_html above.
				if ( 'string' === typeof toggle_icon ) {
					$( '.elementor-element-' + id).find( '.hfe-nav-menu-icon' ).html( hfe_sanitize_icon_html( toggle_icon ) );
				}

				$this.removeClass( 'hfe-active-menu' );
				$this.attr( 'aria-expanded', 'false' );

				// Close any submenu left open inside the menu. Its inline
				// `visibility: visible` overrides the hidden menu, so its links
				// would stay focusable and clickable while the menu is closed.
				_closeSubmenu( $( '.elementor-element-' + id + ' li.parent-has-child' ), id );

				if ( 'yes' == full_width ){

					$this.removeClass( 'hfe-active-menu-full-width' );
				
					$selector.css( 'width', 'auto' );
					$selector.css( 'left', '0' );
					$selector.css( 'z-index', '0' );
				}				
			} else {

				var layout = $( '.elementor-element-' + id + ' .hfe-nav-menu' ).data( 'layout' );
				var full_width = $selector.data( 'full-width' );
				var close_icon = $( '.elementor-element-' + id + ' nav' ).data( 'close-icon' );

				// See note above: skip the swap when the layout (e.g. flyout)
				// does not define a close icon, otherwise the icon is emptied.
				if ( 'string' === typeof close_icon ) {
					$( '.elementor-element-' + id).find( '.hfe-nav-menu-icon' ).html( hfe_sanitize_icon_html( close_icon ) );
				}

				$this.addClass( 'hfe-active-menu' );
				$this.attr( 'aria-expanded', 'true' );

				if ( 'yes' == full_width ){

					$this.addClass( 'hfe-active-menu-full-width' );

					var closestElement = $( '.elementor-element-' + id ).closest('.elementor-section, .e-con-boxed.e-parent, .e-con-full.e-parent');
					var width = closestElement.outerWidth();
					var sec_pos = closestElement.offset().left - $selector.offset().left;
				
					$selector.css( 'width', width + 'px' );
					$selector.css( 'left', sec_pos + 'px' );
					$selector.css( 'z-index', '9999' );
				}
			}

			if ( had_focus && this !== document.activeElement ) {
				$this.trigger( 'focus' );
			}

			if( $( '.elementor-element-' + id + ' nav' ).hasClass( 'menu-is-active' ) ) {

				$( '.elementor-element-' + id + ' nav' ).removeClass( 'menu-is-active' );
			}else {

				$( '.elementor-element-' + id + ' nav' ).addClass( 'menu-is-active' );
				
				// Focus on first menu item when menu opens
				if ( event.type === 'keyup' ) {
					setTimeout(function() {
						$selector.find('li:first-child > a').focus();
					}, 100);
				}
			}				
		} );
	}

	function _handleSinglePageMenu( id, layout ) {
		$( '.elementor-element-' + id + ' ul.hfe-nav-menu li a' ).on(
			'click',
			function ( event ) {
				var $this = $( this );
				var link  = $this.attr( 'href' );
				var linkValue = '';
				
				// Check if this is an anchor link
				if ( link && link.includes( '#' ) ) {
					// Get the hash value
					if ( link.charAt(0) === '#' ) {
						event.preventDefault();
						linkValue = link.slice( 1 );
					} else {
						var index = link.indexOf( '#' );
						if ( index !== -1 ) {
							linkValue = link.slice( index + 1 );
						}
					}
				}
				
				if ( linkValue.length > 0 ) {
					var targetSection = $( '#' + linkValue );

					if ( targetSection.length ) {	// Check if the target section exists.
						$('html, body').animate({
							scrollTop: targetSection.offset().top
						}, 800); 
					}

					// Close the menu after clicking anchor link
					setTimeout(function() {
						if ( 'expandible' == layout ) {
							// For expandible layout, trigger click on toggle if menu is open
							var $toggle = $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' );
							if ( $toggle.hasClass( 'hfe-active-menu' ) ) {
								$toggle.trigger( 'click' );
							}
						} else if ( 'flyout' == layout ) {
							// For flyout layout, use the close menu function
							_closeMenu( id );
						} else {
							// For horizontal and vertical layouts on mobile/tablet
							if ( window.matchMedia( '(max-width: 1024px)' ).matches ) {
								if ( $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-tablet') || 
									 $( '.elementor-element-' + id ).hasClass('hfe-nav-menu__breakpoint-mobile') ) {
									var $toggle = $( '.elementor-element-' + id + ' .hfe-nav-menu__toggle' );
									if ( $toggle.hasClass( 'hfe-active-menu' ) ) {
										$toggle.trigger( 'click' );
									}
								}
							}
						}
					}, 100); // Small delay to ensure smooth scrolling starts first
				}
			}
		);
	}

	/**
	 * This function handles polylang plugin's lang switcher if present in the menu.
	 *
	 * @param {Object} $scope The current element(hfe nav menu) wrapped with jQuery.
	 */
	function _handlePolylangSwitcher( $scope ) {
		var polylangSwitcher = $scope.find( '.hfe-nav-menu nav .pll-parent-menu-item a.hfe-menu-item' );
		var hrefProperty     = polylangSwitcher.prop( 'href' );
		if ( undefined !== hrefProperty && hrefProperty.includes( '#' ) ) {
			var index = hrefProperty.indexOf( '#' );
			var value = hrefProperty.slice( index );
			if ( value === '#pll_switcher' ) {
				polylangSwitcher.prop( 'href', '#' );
			}
		}
	}

	$( window ).on( 'elementor/frontend/init', function () {

		elementorFrontend.hooks.addAction( 'frontend/element_ready/navigation-menu.default', WidgethfeNavMenuHandler );
		elementorFrontend.hooks.addAction( 'frontend/element_ready/hfe-search-button.default', WidgethfeSearchButton );
	});
} )( jQuery );
