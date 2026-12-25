<?php
/**
 * Astra functions and definitions
 *
 * @package Astra
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Define Constants
 */
define( 'ASTRA_THEME_VERSION', '4.14.3' );
define( 'ASTRA_THEME_SETTINGS', 'astra-settings' );
define( 'ASTRA_THEME_DIR', trailingslashit( get_template_directory() ) );
define( 'ASTRA_THEME_URI', trailingslashit( esc_url( get_template_directory_uri() ) ) );
define( 'ASTRA_THEME_ORG_VERSION', file_exists( ASTRA_THEME_DIR . 'inc/w-org-version.php' ) );

define( 'ASTRA_EXT_MIN_VER', '4.12.0' );

if ( ASTRA_THEME_ORG_VERSION ) {
    require_once ASTRA_THEME_DIR . 'inc/w-org-version.php';
}

require_once ASTRA_THEME_DIR . 'inc/core/class-astra-theme-options.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-theme-strings.php';
require_once ASTRA_THEME_DIR . 'inc/core/common-functions.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-icons.php';

define( 'ASTRA_WEBSITE_BASE_URL', 'https://wpastra.com' );

require_once ASTRA_THEME_DIR . 'inc/theme-update/astra-update-functions.php';
require_once ASTRA_THEME_DIR . 'inc/theme-update/class-astra-theme-background-updater.php';

require_once ASTRA_THEME_DIR . 'inc/customizer/class-astra-font-families.php';

if ( is_admin() ) {
    require_once ASTRA_THEME_DIR . 'inc/customizer/class-astra-fonts-data.php';
}

require_once ASTRA_THEME_DIR . 'inc/lib/webfont/class-astra-webfont-loader.php';
require_once ASTRA_THEME_DIR . 'inc/lib/docs/class-astra-docs-loader.php';
require_once ASTRA_THEME_DIR . 'inc/customizer/class-astra-fonts.php';

require_once ASTRA_THEME_DIR . 'inc/dynamic-css/custom-menu-old-header.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/container-layouts.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/astra-icons.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-walker-page.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-enqueue-scripts.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-gutenberg-editor-css.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-wp-editor-css.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-command-palette.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/block-editor-compatibility.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/inline-on-mobile.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/content-background.php';
require_once ASTRA_THEME_DIR . 'inc/dynamic-css/dark-mode.php';
require_once ASTRA_THEME_DIR . 'inc/class-astra-dynamic-css.php';
require_once ASTRA_THEME_DIR . 'inc/class-astra-global-palette.php';

if ( ! defined( 'ASTRA_SITES_VER' ) || version_compare( ASTRA_SITES_VER, '4.3.7', '<' ) || version_compare( ASTRA_SITES_VER, '4.4.4', '>' ) ) {
    require_once ASTRA_THEME_DIR . 'inc/lib/class-astra-nps-notice.php';
    require_once ASTRA_THEME_DIR . 'inc/lib/class-astra-nps-survey.php';
}

require_once ASTRA_THEME_DIR . 'inc/core/class-astra-attr.php';
require_once ASTRA_THEME_DIR . 'inc/template-tags.php';
require_once ASTRA_THEME_DIR . 'inc/widgets.php';
require_once ASTRA_THEME_DIR . 'inc/core/theme-hooks.php';
require_once ASTRA_THEME_DIR . 'inc/admin-functions.php';
require_once ASTRA_THEME_DIR . 'inc/class-astra-memory-limit-notice.php';
require_once ASTRA_THEME_DIR . 'inc/core/sidebar-manager.php';

require_once ASTRA_THEME_DIR . 'inc/markup-extras.php';
require_once ASTRA_THEME_DIR . 'inc/extras.php';
require_once ASTRA_THEME_DIR . 'inc/blog/blog-config.php';
require_once ASTRA_THEME_DIR . 'inc/blog/blog.php';
require_once ASTRA_THEME_DIR . 'inc/blog/single-blog.php';

require_once ASTRA_THEME_DIR . 'inc/template-parts.php';
require_once ASTRA_THEME_DIR . 'inc/class-astra-loop.php';
require_once ASTRA_THEME_DIR . 'inc/class-astra-mobile-header.php';

require_once ASTRA_THEME_DIR . 'inc/class-astra-after-setup-theme.php';
require_once ASTRA_THEME_DIR . 'inc/core/class-astra-admin-helper.php';
require_once ASTRA_THEME_DIR . 'inc/schema/class-astra-schema.php';

require_once ASTRA_THEME_DIR . 'admin/includes/class-astra-learn.php';
require_once ASTRA_THEME_DIR . 'admin/includes/class-astra-api-init.php';

if ( is_admin() ) {
    require_once ASTRA_THEME_DIR . 'inc/core/class-astra-admin-settings.php';
    require_once ASTRA_THEME_DIR . 'admin/class-astra-admin-loader.php';
    require_once ASTRA_THEME_DIR . 'inc/lib/astra-notices/class-bsf-admin-notices.php';
}

require_once ASTRA_THEME_DIR . 'admin/class-astra-bsf-analytics.php';

require_once ASTRA_THEME_DIR . 'inc/metabox/class-astra-meta-boxes.php';
require_once ASTRA_THEME_DIR . 'inc/metabox/class-astra-meta-box-operations.php';
require_once ASTRA_THEME_DIR . 'inc/metabox/class-astra-elementor-editor-settings.php';

require_once ASTRA_THEME_DIR . 'inc/customizer/class-astra-customizer.php';

require_once ASTRA_THEME_DIR . 'inc/modules/posts-structures/class-astra-post-structures.php';
require_once ASTRA_THEME_DIR . 'inc/modules/related-posts/class-astra-related-posts.php';

require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-gutenberg.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-jetpack.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/woocommerce/class-astra-woocommerce.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/edd/class-astra-edd.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/lifterlms/class-astra-lifterlms.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/learndash/class-astra-learndash.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-beaver-builder.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-bb-ultimate-addon.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-contact-form-7.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-visual-composer.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-site-origin.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-gravity-forms.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-bne-flyout.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-ubermeu.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-divi-builder.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-amp.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-yoast-seo.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/surecart/class-astra-surecart.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-starter-content.php';
require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-buddypress.php';
require_once ASTRA_THEME_DIR . 'inc/addons/transparent-header/class-astra-ext-transparent-header.php';
require_once ASTRA_THEME_DIR . 'inc/addons/breadcrumbs/class-astra-breadcrumbs.php';
require_once ASTRA_THEME_DIR . 'inc/addons/scroll-to-top/class-astra-scroll-to-top.php';
require_once ASTRA_THEME_DIR . 'inc/addons/heading-colors/class-astra-heading-colors.php';
require_once ASTRA_THEME_DIR . 'inc/builder/class-astra-builder-loader.php';

if ( version_compare( PHP_VERSION, '5.4', '>=' ) ) {
    require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-elementor.php';
    require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-elementor-pro.php';
    require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-web-stories.php';
}

if ( version_compare( PHP_VERSION, '5.3', '>=' ) ) {
    require_once ASTRA_THEME_DIR . 'inc/compatibility/class-astra-beaver-themer.php';
}

require_once ASTRA_THEME_DIR . 'inc/core/markup/class-astra-markup.php';
require_once ASTRA_THEME_DIR . 'inc/abilities/bootstrap.php';

require_once ASTRA_THEME_DIR . 'inc/core/deprecated/deprecated-filters.php';
require_once ASTRA_THEME_DIR . 'inc/core/deprecated/deprecated-hooks.php';
require_once ASTRA_THEME_DIR . 'inc/core/deprecated/deprecated-functions.php';


/* =====================================
   NEWS SLIDER - shortcode: [my_news_grid]
===================================== */

function my_news_enqueue_swiper() {

    wp_enqueue_style(
        'my-swiper-css',
        'https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.css',
        array(),
        '11.1.14'
    );

    wp_enqueue_script(
        'my-swiper-js',
        'https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.js',
        array(),
        '11.1.14',
        true
    );
}
add_action( 'wp_enqueue_scripts', 'my_news_enqueue_swiper' );


function my_news_post_grid() {

    $query = new WP_Query( array(
        'post_type'      => 'post',
        'posts_per_page' => 8,
        'category_name'  => 'news',
        'post_status'    => 'publish',
        'orderby'        => 'date',
        'order'          => 'DESC',
    ) );

    if ( ! $query->have_posts() ) {
        return '<p>No news posts found.</p>';
    }

    $uid = 'news-slider-' . wp_rand( 100, 9999 );

    ob_start();
    ?>

    <div class="my-news-slider swiper" id="<?php echo esc_attr( $uid ); ?>">

        <div class="swiper-wrapper">

        <?php
        while ( $query->have_posts() ) {
            $query->the_post();

            $views = 68;
$likes = 86;
            ?>

            <div class="swiper-slide">

                <div class="my-news-card">

                    <div class="my-news-image">
                        <a href="<?php echo esc_url( get_permalink() ); ?>">
                            <?php
                            if ( has_post_thumbnail() ) {
                                the_post_thumbnail( 'medium' );
                            }
                            ?>
                        </a>
                    </div>

                    <div class="my-news-content">

                        <div class="my-news-meta">
                            <?php echo esc_html( get_the_date( 'l d, F Y' ) ); ?>
                            | By <?php echo esc_html( get_the_author() ); ?>
                        </div>

                        <a class="my-news-title"
                           href="<?php echo esc_url( get_permalink() ); ?>">
                            <?php echo esc_html( get_the_title() ); ?>
                        </a>

                        <div class="my-news-stats">

                            <span class="my-news-views">
                                <img src="http://localhost/wordpress/wp-content/uploads/2026/12/Group-198-1.svg" alt="Views">
                                <?php echo esc_html( $views ); ?>
                            </span>

                            <span class="my-news-likes">
                                <span>♡</span>
                                <?php echo esc_html( $likes ); ?>
                            </span>

                        </div>
                    </div>

                </div>

            </div>

            <?php
        }

        wp_reset_postdata();
        ?>

        </div>

        <div class="swiper-pagination"></div>

    </div>


    <style>

    .news-grid,
    .news-grid .elementor-widget,
    .news-grid .elementor-shortcode {
        min-width: 0;
        width: 100%;
    }

    #<?php echo esc_attr( $uid ); ?> {
        width: 100%;
        padding-bottom: 50px;
    }

    #<?php echo esc_attr( $uid ); ?> .swiper-slide {
        height: auto;
    }

    #<?php echo esc_attr( $uid ); ?> .my-news-card {
        height: 100%;
    }

    #<?php echo esc_attr( $uid ); ?> .swiper-pagination {
        position: absolute;
        bottom: 0 !important;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        width: 100%;
    }

    #<?php echo esc_attr( $uid ); ?> .swiper-pagination-bullet {
        width: 15px;
        height: 15px;
        margin: 0 !important;
        background: #BFD2F8;
        opacity: 1;
        border-radius: 50%;
        cursor: pointer;
    }

    #<?php echo esc_attr( $uid ); ?> .swiper-pagination-bullet-active {
        background: #1F2B6C;
        opacity: 1;
    }

    </style>


  <script>
window.addEventListener('load', function () {

    var sliderElement = document.getElementById(
        '<?php echo esc_js( $uid ); ?>'
    );

    if (sliderElement && typeof Swiper !== 'undefined') {

        new Swiper(sliderElement, {

            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 20,

            speed: 700,

            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false
            },

            loop: true,

            pagination: {
                el: sliderElement.querySelector('.swiper-pagination'),
                clickable: true
            },

            breakpoints: {

                768: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                    spaceBetween: 20,

                    grid: {
                        rows: 2,
                        fill: 'row'
                    }
                }

            }

        });

    }

});
</script>

    <?php

    return ob_get_clean();
}

add_shortcode( 'my_news_grid', 'my_news_post_grid' );


/* =====================================
   DOCTORS
   - Slider shortcode: [doctors_slider]
   - Single doctor page: custom card (overrides Elementor/Astra layout)
   CPT: doctor-profile
   ACF: specialty, qualification, experience (Text); linkedin, facebook, instagram (URL)
===================================== */

// Featured image support for the CPT
add_action( 'init', function () {
    add_post_type_support( 'doctor-profile', 'thumbnail' );
}, 20 );

// Shared card renderer (used by slider and single page)
function doctor_render_card( $id, $button_text = 'View Profile', $button_url = '' ) {
    $get = function ( $key ) use ( $id ) {
        return function_exists( 'get_field' ) ? get_field( $key, $id ) : '';
    };

    $specialty     = $get( 'specialty' );
if ( ! $specialty ) {
    $specialty = $get( 'speciality' );
}
if ( ! $specialty ) {
    $specialty = get_post_meta( $id, 'specialty', true );
}
    $qualification = $get( 'qualification' );
    $experience    = $get( 'experience' );

    $socials = array(
        'linkedin'  => 'fa-linkedin-in',
        'facebook'  => 'fa-facebook-f',
        'instagram' => 'fa-instagram',
    );

    if ( ! $button_url ) {
        $button_url = get_permalink( $id );
    }

    ob_start(); ?>
    <div class="doctor-photo">
        <?php if ( has_post_thumbnail( $id ) ) : ?>
            <?php echo get_the_post_thumbnail( $id, 'large' ); ?>
        <?php else : ?>
            <div class="doctor-noimg"></div>
        <?php endif; ?>
    </div>

    <div class="doctor-info">
        <h3><?php echo esc_html( get_the_title( $id ) ); ?></h3>

        <?php if ( $specialty ) : ?>
            <p class="doctor-specialty"><?php echo esc_html( $specialty ); ?></p>
        <?php endif; ?>

        <?php if ( $qualification ) : ?>
            <p class="doctor-meta"><?php echo esc_html( $qualification ); ?></p>
        <?php endif; ?>

        <?php if ( $experience ) : ?>
            <p class="doctor-meta"><?php echo esc_html( $experience ); ?></p>
        <?php endif; ?>

        <div class="doctor-social">
            <?php foreach ( $socials as $field => $icon ) :
                $url = $get( $field );
                $url = $url ? $url : '#'; ?>
                <a href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr( $field ); ?>">
                    <i class="fa-brands <?php echo esc_attr( $icon ); ?>"></i>
                </a>
            <?php endforeach; ?>
        </div>
    </div>

    <a class="doctor-btn" href="<?php echo esc_url( $button_url ); ?>"><?php echo esc_html( $button_text ); ?></a>
    <?php
    return ob_get_clean();
}

// Slider shortcode: [doctors_slider count="9"]
function doctors_slider_shortcode( $atts ) {
    $atts = shortcode_atts( array( 'count' => 9 ), $atts, 'doctors_slider' );

    $q = new WP_Query( array(
        'post_type'      => 'doctor-profile',
        'posts_per_page' => intval( $atts['count'] ),
        'post_status'    => 'publish',
    ) );

    if ( ! $q->have_posts() ) {
        return '';
    }

    ob_start(); ?>
    <div class="swiper doctors-swiper">
        <div class="swiper-wrapper">
        <?php while ( $q->have_posts() ) : $q->the_post(); ?>
            <div class="swiper-slide doctor-card">
                <?php echo doctor_render_card( get_the_ID(), 'View Profile' ); ?>
            </div>
        <?php endwhile; ?>
        </div>
        <div class="swiper-pagination"></div>
    </div>
    <?php
    wp_reset_postdata();
    return ob_get_clean();
}
add_shortcode( 'doctors_slider', 'doctors_slider_shortcode' );

// Single doctor shortcode: [doctor_card] (optional, for use anywhere)
function doctor_card_shortcode() {
    $id = get_the_ID();
    if ( ! $id ) {
        return '';
    }
    return '<div class="doctor-card doctor-card-single">'
        . doctor_render_card( $id, 'Back to Home', home_url( '/' ) )
        . '</div>';
}
add_shortcode( 'doctor_card', 'doctor_card_shortcode' );

// Replace the whole single doctor page body with the card
function doctor_single_override() {
    if ( ! is_singular( 'doctor-profile' ) ) {
        return;
    }

    get_header();
    echo '<div class="doctor-single-wrap">';
    while ( have_posts() ) {
        the_post();
        echo do_shortcode( '[doctor_card]' );
    }
    echo '</div>';
    get_footer();
    exit;
}
add_action( 'template_redirect', 'doctor_single_override', 99 );

// Assets: Swiper (same handles as news slider), Font Awesome, Work Sans, CSS, slider init
function doctors_slider_assets() {
    wp_enqueue_style( 'my-swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.css', array(), '11.1.14' );
    wp_enqueue_script( 'my-swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.js', array(), '11.1.14', true );
    wp_enqueue_style( 'fa-doctors', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css', array(), '6.5.1' );
    wp_enqueue_style( 'doctors-font', 'https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;700;800&display=swap', array(), null );

    $css = "
    .doctors-swiper{width:100%;padding-bottom:50px}
    .doctors-swiper .swiper-slide{height:auto}
    .doctor-card{border-radius:6px;overflow:hidden;background:#fff;display:flex;flex-direction:column;font-family:'Work Sans',sans-serif}
    .doctor-photo img{width:100%;height:460px;object-fit:cover;object-position:top;display:block;border-radius:0}
    .doctor-noimg{width:100%;height:360px;background:#e6ecf8}
    .doctor-info{background:#BFD2F8;text-align:center;padding:28px 16px 32px;flex:1}
    .doctor-info h3{margin:0 0 14px;font-size:18px;font-weight:400;color:#1F2B6C;line-height:100%}
    .doctor-specialty{margin:0 0 22px;font-size:18px;font-weight:700;letter-spacing:16%;text-transform:uppercase;color:#1F2B6C;line-height:100%}
    .doctor-meta{margin:0 0 8px;font-size:14px;font-weight:400;color:#1F2B6C}
    .doctor-social{display:flex;justify-content:center;align-items:center;gap:28px}
    .doctor-social a{width:36px;height:36px;border-radius:50%;background:#1F2B6C;color:#BFD2F8;display:flex;align-items:center;justify-content:center;font-size:16px;transition:background .2s}
    .doctor-social a:hover{background:#151d4d;color:#fff}
    .doctor-btn{display:block;background:#1F2B6C;color:#BFD2F8;text-align:center;padding:16px;font-size:18px;font-weight:300;letter-spacing:.5px;transition:background .2s}
    .doctor-btn:hover{background:#151d4d;color:#fff}
    .doctor-card a,.doctor-card a:hover,.doctor-card a:focus,.doctor-card a:visited{text-decoration:none!important;box-shadow:none!important;border-bottom:none!important}
    .doctors-swiper .swiper-pagination{display:flex;justify-content:center;align-items:center;gap:8px;width:100%;bottom:0!important}
    .doctors-swiper .swiper-pagination-bullet{width:15px;height:15px;margin:0!important;background:#BFD2F8;opacity:1;border-radius:50%}
    .doctors-swiper .swiper-pagination-bullet-active{background:#1F2B6C}
    .doctor-single-wrap{padding:60px 20px;background:#fff}
    .doctor-card-single{max-width:400px;margin:0 auto;box-shadow:0 4px 20px rgba(0,0,0,.08)}
    @media (max-width:767px){.doctor-photo img,.doctor-noimg{height:300px}}
    ";
    wp_add_inline_style( 'my-swiper-css', $css );

    wp_add_inline_script( 'my-swiper-js', "
        window.addEventListener('load', function () {
            if (typeof Swiper === 'undefined') return;
            document.querySelectorAll('.doctors-swiper').forEach(function (el) {
                new Swiper(el, {
                    slidesPerView: 1,
                    spaceBetween: 24,
                    pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
                    breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
                });
            });
        });
    " );
}
add_action( 'wp_enqueue_scripts', 'doctors_slider_assets' );

function my_custom_breadcrumb() {

    if (is_page('free-checkup')) {

        return '<div class="custom-breadcrumb">
            <a href="' . esc_url(home_url('/')) . '">Home</a>
            <span> / </span>
            <a href="' . esc_url(home_url('/services/')) . '">Services</a>
        </div>';

    }

    return '';
}
add_shortcode('custom_breadcrumb', 'my_custom_breadcrumb');
/* =====================================
   ALL DOCTORS PAGE
   Shortcode: [all_doctors]
===================================== */

function all_doctors_page_shortcode() {

    $query = new WP_Query(array(
        'post_type'      => 'doctor-profile',
        'posts_per_page' => -1,
        'post_status'    => 'publish',
        'orderby'        => 'date',
        'order'          => 'ASC',
    ));

    if (!$query->have_posts()) {
        return '<p>No doctors found.</p>';
    }

    ob_start();
    ?>

    <div class="all-doctors-grid">

        <?php while ($query->have_posts()) : $query->the_post(); ?>

            <div class="doctor-card">
                <?php echo doctor_render_card(get_the_ID(), 'View Profile'); ?>
            </div>

        <?php endwhile; ?>

    </div>

    <style>
    .all-doctors-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
        width: 1280px;
		max-width:100%;
		margin:0 auto;
		padding: 64px 20px;
    }

    .all-doctors-grid .doctor-card {
        width: 100%;
        min-width: 0;
    }

    @media (max-width: 768px) {
        .all-doctors-grid {
            grid-template-columns: repeat(2 ,1fr);
            gap: 25px;
			padding:30px 20px!important;
		}
    }
	@media (max-width: 480px) {
        .all-doctors-grid {
            grid-template-columns: repeat(1 ,1fr);
            gap: 25px;
        }
    }
		@media (width:320px){
			.all-doctors-grid
			{
				padding:30px 10px!important;
			}
		}
	
    </style>

    <?php

    wp_reset_postdata();

    return ob_get_clean();
}

add_shortcode('all_doctors', 'all_doctors_page_shortcode');
