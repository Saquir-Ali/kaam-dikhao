import React from "react";

const TermsAndCondition = () => {
    return (
        <div className="prose max-w-4xl mx-auto">
            <h1>Terms and Conditions</h1>
            <p>This platform is managed by students, not industry professionals. By using our platform, you agree to the following:</p>
            <ul>
                <li>Services are provided on a best-effort basis without professional guarantees.</li>
                <li>In case of service shutdown, data loss, or platform discontinuation, no refunds will be issued.</li>
                <li>Usage of this platform is at your own discretion and responsibility.</li>
            </ul>
            <p>For any concerns, contact us at <a href="mailto:support@yourdomain.com">support@yourdomain.com</a>.</p>
        </div>
    );
}

export default TermsAndCondition;