import React from 'react';

function NavBar({ user, onLogout, onHome, onBuy, onCart }) {
    return (
        <nav className="navbar navbar-dark bg-dark px-3">
            <h3 className="text-white mb-0"> SHOPY</h3>
            {user && (
                <>
                    <span className="text-white ms-4"> Hello, {user.username}</span>
                    <div className="ms-auto d-flex gap-2">
                        <button className="btn btn-outline-light" onClick={onHome}> Home </button>

                        <button className="btn btn-outline-light" onClick={onBuy}>Buy</button>

                        <button className="btn btn-outline-light" onClick={onCart}>Cart</button>

                        <button className="btn btn-danger" onClick={onLogout}>Logout</button>

                    </div>
                </>
            )}

        </nav>
    );
}

export default NavBar;