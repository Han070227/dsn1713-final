// Add to Cart notification
document.querySelectorAll('.btn-add-cart').forEach(button => {
    button.addEventListener('click', () => {

        const card = button.closest('.menu-card');
        const item = card.querySelector('h2').textContent;

        Swal.fire({
            title: 'Added to Cart!',
            text: item + ' has been added.',
            icon: 'success',
            confirmButtonText: 'Continue Shopping',
            confirmButtonColor: '#23754A',
            background: '#292929',
            color: '#F5F2D7'
        });

    });
});