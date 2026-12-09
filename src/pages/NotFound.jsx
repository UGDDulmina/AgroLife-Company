import { Link } from 'react-router-dom';
import { Button } from '../components/UI';
import { SeoHead } from '../components/Layout';

export default function NotFound() {
    return (
        <>
            <SeoHead title="Page Not Found" />
            <div className="min-h-screen flex items-center justify-center p-6 text-center">
                <div className="max-w-md">
                    <div className="text-9xl font-black text-primary/10 mb-8">404</div>
                    <h1 className="text-4xl font-black text-primary mb-4">You've hit a dead end</h1>
                    <p className="text-gray-500 text-lg mb-10">
                        The page you're looking for doesn't exist or has been moved. Let's get you back to the fields.
                    </p>
                    <Button size="lg" asChild>
                        <Link to="/">Go Back Home</Link>
                    </Button>
                </div>
            </div>
        </>
    );
}
