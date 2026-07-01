function wantsHtml(req) {
    if (req.is('application/json')) {
        return false;
    }

    if (req.is('application/x-www-form-urlencoded')) {
        return true;
    }

    const accept = req.get('Accept') || '';
    return accept.includes('text/html');
}

function respond(req, res, { page, message, success, statusCode = 200 }) {
    if (page && wantsHtml(req)) {
        const param = success ? 'success' : 'error';
        return res.redirect(`/${page}?${param}=${encodeURIComponent(message)}`);
    }

    return res.status(statusCode).send(message);
}

function validateCredentials(req, res, page) {
    const { email, password } = req.body;

    if (!email || !password) {
        respond(req, res, {
            page,
            message: 'Email and password are required',
            success: false,
            statusCode: 400
        });
        return null;
    }

    return { email, password };
}

module.exports = {
    wantsHtml,
    respond,
    validateCredentials
};
