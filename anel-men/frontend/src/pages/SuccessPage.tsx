import SectionHeader from "../components/ui/SectionHeader";
import { navigate } from '../router'


export default function SuccessPage() {
    
    return (
        <section className="mx-auto max-w-3xl py-8">
            <SectionHeader
                title="Interview Complete"
            />
            <div className="mt-8 space-y-6 text-[#C4C9D5]">
                <div className="text-center py-8 bg-[#1A1B22] border border-[#2A2B35] rounded-lg">
                    <div className="flex justify-center mb-4">
                        <svg className="w-12 h-12 text-[#38E8A0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-[#F4F4F7] mb-2">Verified</h3>
                    <p className="text-[#9E9EA7]">
                        Your AI interview has been verified successfully.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                        className="w-full py-3 bg-[#6C63FF] text-white rounded-lg font-medium text-sm hover:bg-[#5254e0] transition-colors"
                        onClick={() => navigate('/')}
                    >
                        Browse Feed
                    </button>
                    <button
                        className="w-full py-3 bg-transparent border border-[#2A2B35] rounded-lg font-medium text-sm text-[#F4F4F7] hover:bg-[#1A1B22] transition-colors"
                        onClick={() => navigate('/create')}
                        >
                            Create Post
                    </button>
                </div>
            </div>
        </section>
    )
}