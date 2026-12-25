
<?php
get_header();
?>

<style>
.med404 {
    min-height: 75vh;
    display: flex;
    align-items: center;
    padding: 60px 25px;
    background: #F5F8FF;
}

.med404-container {
    max-width: 1200px;
    width: 100%;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
}

.med404-content {
    text-align: left;
}

.med404-label {
    display: flex;
    background: #BFD2F8;
    color: #1F2B6C;
    padding: 9px 18px;
    border-radius: 30px;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 20px;
	width:31%;
}

.med404-number {
    font-size: clamp(100px, 13vw, 170px);
    line-height: 1;
    font-weight: 800;
    color: #1F2B6C;
    margin: 0;
}

.med404-number span {
    color: #159EEC;
}

.med404 h1 {
    font-size: 38px;
    color: #1F2B6C;
    margin: 20px 0;
    font-weight: 700;
}

.med404 p {
    color: #667085;
    font-size: 16px;
    line-height: 1.8;
    max-width: 470px;
    margin-bottom: 30px;
}

.med404-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}

.med404-buttons a {
    padding: 15px 25px;
    border-radius: 6px;
    text-decoration: none !important;
    font-weight: 600;
    font-size: 14px;
    transition: 0.3s;
}

.med404-home {
    background: #1F2B6C;
    color: #ffffff !important;
}

.med404-home:hover {
    background: #159EEC;
	}

.med404-image {
    position: relative;
    background: #BFD2F8;
    border-radius: 45% 45% 20px 20px;
    padding: 30px;
    min-height: 420px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.med404-image img {
    width: 100%;
    max-width: 430px;
    height: auto;
    object-fit: contain;
}
@media(max-width: 768px) {
	.med404-label
	{
		justify-content:center;
		justify-self:center;
		width:50%;
	}

    .med404 {
        padding: 45px 20px;
    }
	.med404-number
	{
		text-align:center;
	}
    .med404-container {
        grid-template-columns: 1fr;
        gap: 35px;
    }

    .med404 p {
        margin-left: auto;
        margin-right: auto;
		text-align:center;
    }

    .med404-buttons {
        justify-content: center;
    }

    .med404-image {
        min-height: 280px;
    }

    .med404-image img {
        max-width: 300px;
    }
	.med404
	{
		justify-content:center;
		display:flex;
		justify-self:center;
	}
    .med404 h1 {
        font-size: 28px;
		text-align:center;
    }
}
</style>

<section class="med404">

    <div class="med404-container">

        <div class="med404-content">

            <span class="med404-label">
                MEDICAL CARE
            </span>

            <h2 class="med404-number">
                4<span>0</span>4
            </h2>

            <h1>Oops! You're Lost.</h1>

            <p>
                The page you are looking for seems to be missing.
                But don't worry, your health journey is in safe hands.
                Let's get you back on track.
            </p>

            <div class="med404-buttons">

                <a class="med404-home"
                   href="<?php echo esc_url(home_url('/')); ?>">
                    ← Back to Home
                </a>

            </div>

        </div>

        <div class="med404-image">

            <img
            src="http://localhost/wordpress/wp-content/uploads/2026/12/Concerned-Doctor-in-Thought-1.png"
            alt="Medical Doctor Illustration">

        </div>

    </div>

</section>

<?php get_footer(); ?>
