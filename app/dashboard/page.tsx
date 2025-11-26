'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Briefcase } from 'lucide-react';
import OptimizationCard from '@/components/cards/OptimizationCard';
import KeywordCard from '@/components/cards/KeywordCard';
import BannerCard from '@/components/cards/BannerCard';
import ContentPlannerCard from '@/components/cards/ContentPlannerCard';
import PostGeneratorCard from '@/components/cards/PostGeneratorCard';
import MetricsCard from '@/components/cards/MetricsCard';
import NextActionsCard from '@/components/cards/NextActionsCard';

export default function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const profileData = sessionStorage.getItem('profileData');
    const analysisData = sessionStorage.getItem('analysisData');

    if (!profileData || !analysisData) {
      router.push('/');
      return;
    }

    setProfile(JSON.parse(profileData));
    setAnalysis(JSON.parse(analysisData));
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your analysis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Analyze New Profile</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900">LinkedIn Growth Dashboard</h1>
            <div className="w-40"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Overview */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {profile?.headline || 'Your Profile'}
              </h2>
              <p className="text-gray-600 line-clamp-2">
                {profile?.about?.substring(0, 150)}...
              </p>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Headline Card */}
          {analysis?.headline && (
            <OptimizationCard
              title={analysis.headline.title}
              icon={<User className="w-5 h-5 text-blue-600" />}
              bullets={analysis.headline.bullets}
              score={analysis.headline.score}
              section="headline"
              content={profile.headline}
              color="blue"
            />
          )}

          {/* About Card */}
          {analysis?.about && (
            <OptimizationCard
              title={analysis.about.title}
              icon={<User className="w-5 h-5 text-purple-600" />}
              bullets={analysis.about.bullets}
              score={analysis.about.score}
              section="about"
              content={profile.about}
              color="purple"
            />
          )}

          {/* Experience Card */}
          {analysis?.experience && profile?.experience?.[0] && (
            <OptimizationCard
              title="Top Experience"
              icon={<Briefcase className="w-5 h-5 text-green-600" />}
              bullets={analysis.experience.bullets}
              score={analysis.experience.score}
              section="experience"
              content={profile.experience[0].description || profile.experience[0].title}
              color="green"
            />
          )}

          {/* Keyword Card */}
          {analysis?.keywords && (
            <KeywordCard
              keywords={analysis.keywords.keywords || []}
              bullets={analysis.keywords.bullets}
              score={analysis.keywords.score}
            />
          )}

          {/* Banner Card */}
          <BannerCard />

          {/* Metrics Card */}
          <MetricsCard followers={profile?.followers} engagement={profile?.engagement} />

          {/* Content Planner */}
          <ContentPlannerCard />

          {/* Post Generator */}
          <PostGeneratorCard />

          {/* Next Actions - Full Width */}
          <div className="lg:col-span-2">
            <NextActionsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
