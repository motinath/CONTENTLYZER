export async function analyzeProfile(profileData) {
  const analysis = {
    overallScore: 0,
    categories: {},
    suggestions: []
  };

  // Profile Completeness Analysis
  const profileCompleteness = analyzeProfileCompleteness(profileData);
  analysis.categories.profileCompleteness = profileCompleteness;

  // Bio Analysis
  const bioAnalysis = analyzeBio(profileData.bio);
  analysis.categories.bioOptimization = bioAnalysis;

  // Content Analysis
  const contentAnalysis = analyzeContent(profileData.recentPosts);
  analysis.categories.contentStrategy = contentAnalysis;

  // Engagement Analysis
  const engagementAnalysis = analyzeEngagement(profileData);
  analysis.categories.engagement = engagementAnalysis;

  // Social Proof Analysis
  const socialProofAnalysis = analyzeSocialProof(profileData);
  analysis.categories.socialProof = socialProofAnalysis;

  // Calculate overall score
  const scores = Object.values(analysis.categories).map(cat => cat.score);
  analysis.overallScore = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);

  // Generate suggestions based on analysis
  analysis.suggestions = generateSuggestions(analysis.categories);

  return analysis;
}

function analyzeProfileCompleteness(profileData) {
  let score = 0;
  let maxScore = 100;
  const details = [];

  // Profile picture (20 points)
  if (profileData.profilePicture) {
    score += 20;
    details.push({ item: "Profile Picture", status: "✓", points: 20 });
  } else {
    details.push({ item: "Profile Picture", status: "✗", points: 0 });
  }

  // Display name (15 points)
  if (profileData.displayName && profileData.displayName !== profileData.username) {
    score += 15;
    details.push({ item: "Display Name", status: "✓", points: 15 });
  } else {
    details.push({ item: "Display Name", status: "✗", points: 0 });
  }

  // Bio (25 points)
  if (profileData.bio && profileData.bio.length > 10) {
    score += 25;
    details.push({ item: "Bio Description", status: "✓", points: 25 });
  } else {
    details.push({ item: "Bio Description", status: "✗", points: 0 });
  }

  // External URL (15 points)
  if (profileData.externalUrl) {
    score += 15;
    details.push({ item: "External URL", status: "✓", points: 15 });
  } else {
    details.push({ item: "External URL", status: "✗", points: 0 });
  }

  // Content availability (25 points)
  if (profileData.postCount > 0) {
    score += 25;
    details.push({ item: "Has Content", status: "✓", points: 25 });
  } else {
    details.push({ item: "Has Content", status: "✗", points: 0 });
  }

  return {
    score: Math.round((score / maxScore) * 100),
    details,
    title: "Profile Completeness"
  };
}

function analyzeBio(bio) {
  let score = 0;
  const details = [];

  // Length check (20 points)
  if (bio.length >= 50 && bio.length <= 150) {
    score += 20;
    details.push({ item: "Optimal Length (50-150 chars)", status: "✓", points: 20 });
  } else {
    details.push({ item: "Optimal Length (50-150 chars)", status: "✗", points: 0 });
  }

  // Emoji usage (15 points)
  const emojiRegex = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu;
  if (emojiRegex.test(bio)) {
    score += 15;
    details.push({ item: "Contains Emojis", status: "✓", points: 15 });
  } else {
    details.push({ item: "Contains Emojis", status: "✗", points: 0 });
  }

  // Keywords (25 points)
  const keywords = ['creator', 'artist', 'photographer', 'travel', 'food', 'fitness', 'lifestyle', 'business', 'coach', 'entrepreneur'];
  const hasKeywords = keywords.some(keyword => bio.toLowerCase().includes(keyword));
  if (hasKeywords) {
    score += 25;
    details.push({ item: "Contains Relevant Keywords", status: "✓", points: 25 });
  } else {
    details.push({ item: "Contains Relevant Keywords", status: "✗", points: 0 });
  }

  // Call to action (20 points)
  const ctaWords = ['contact', 'dm', 'link', 'website', 'shop', 'book', 'follow'];
  const hasCTA = ctaWords.some(word => bio.toLowerCase().includes(word));
  if (hasCTA) {
    score += 20;
    details.push({ item: "Has Call to Action", status: "✓", points: 20 });
  } else {
    details.push({ item: "Has Call to Action", status: "✗", points: 0 });
  }

  // Hashtags in bio (20 points)
  const hashtagCount = (bio.match(/#\w+/g) || []).length;
  if (hashtagCount >= 1 && hashtagCount <= 3) {
    score += 20;
    details.push({ item: "Optimal Hashtag Usage (1-3)", status: "✓", points: 20 });
  } else {
    details.push({ item: "Optimal Hashtag Usage (1-3)", status: "✗", points: 0 });
  }

  return {
    score: Math.round(score),
    details,
    title: "Bio Optimization"
  };
}

function analyzeContent(recentPosts) {
  let score = 0;
  const details = [];

  if (!recentPosts || recentPosts.length === 0) {
    return {
      score: 0,
      details: [{ item: "No recent posts found", status: "✗", points: 0 }],
      title: "Content Strategy"
    };
  }

  // Hashtag usage (30 points)
  const avgHashtags = recentPosts.reduce((sum, post) => sum + (post.hashtags?.length || 0), 0) / recentPosts.length;
  if (avgHashtags >= 5 && avgHashtags <= 15) {
    score += 30;
    details.push({ item: "Optimal Hashtag Count (5-15)", status: "✓", points: 30 });
  } else {
    details.push({ item: "Optimal Hashtag Count (5-15)", status: "✗", points: 0 });
  }

  // Caption length (25 points)
  const avgCaptionLength = recentPosts.reduce((sum, post) => sum + (post.caption?.length || 0), 0) / recentPosts.length;
  if (avgCaptionLength >= 50 && avgCaptionLength <= 300) {
    score += 25;
    details.push({ item: "Good Caption Length", status: "✓", points: 25 });
  } else {
    details.push({ item: "Good Caption Length", status: "✗", points: 0 });
  }

  // Consistency (25 points)
  const hasConsistentPosting = recentPosts.length >= 3;
  if (hasConsistentPosting) {
    score += 25;
    details.push({ item: "Regular Posting", status: "✓", points: 25 });
  } else {
    details.push({ item: "Regular Posting", status: "✗", points: 0 });
  }

  // Engagement potential (20 points)
  const avgEngagement = recentPosts.reduce((sum, post) => sum + (post.likes || 0) + (post.comments || 0), 0) / recentPosts.length;
  if (avgEngagement > 50) {
    score += 20;
    details.push({ item: "Good Engagement", status: "✓", points: 20 });
  } else {
    details.push({ item: "Good Engagement", status: "✗", points: 0 });
  }

  return {
    score: Math.round(score),
    details,
    title: "Content Strategy"
  };
}

function analyzeEngagement(profileData) {
  let score = 0;
  const details = [];

  // Follower to following ratio (30 points)
  const ratio = profileData.followerCount / (profileData.followingCount || 1);
  if (ratio >= 1) {
    score += 30;
    details.push({ item: "Healthy Follower Ratio", status: "✓", points: 30 });
  } else {
    details.push({ item: "Healthy Follower Ratio", status: "✗", points: 0 });
  }

  // Account activity (25 points)
  if (profileData.postCount > 10) {
    score += 25;
    details.push({ item: "Active Account (10+ posts)", status: "✓", points: 25 });
  } else {
    details.push({ item: "Active Account (10+ posts)", status: "✗", points: 0 });
  }

  // Content to follower ratio (25 points)
  const contentRatio = profileData.postCount / (profileData.followerCount / 100);
  if (contentRatio >= 0.5) {
    score += 25;
    details.push({ item: "Good Content Volume", status: "✓", points: 25 });
  } else {
    details.push({ item: "Good Content Volume", status: "✗", points: 0 });
  }

  // Account accessibility (20 points)
  if (!profileData.isPrivate) {
    score += 20;
    details.push({ item: "Public Account", status: "✓", points: 20 });
  } else {
    details.push({ item: "Public Account", status: "✗", points: 0 });
  }

  return {
    score: Math.round(score),
    details,
    title: "Engagement Metrics"
  };
}

function analyzeSocialProof(profileData) {
  let score = 0;
  const details = [];

  // Verification status (40 points)
  if (profileData.isVerified) {
    score += 40;
    details.push({ item: "Verified Account", status: "✓", points: 40 });
  } else {
    details.push({ item: "Verified Account", status: "✗", points: 0 });
  }

  // Follower count (30 points)
  if (profileData.followerCount >= 10000) {
    score += 30;
    details.push({ item: "Strong Follower Base (10K+)", status: "✓", points: 30 });
  } else if (profileData.followerCount >= 1000) {
    score += 20;
    details.push({ item: "Good Follower Base (1K+)", status: "✓", points: 20 });
  } else {
    details.push({ item: "Growing Follower Base", status: "✗", points: 0 });
  }

  // External presence (30 points)
  if (profileData.externalUrl) {
    score += 30;
    details.push({ item: "External Web Presence", status: "✓", points: 30 });
  } else {
    details.push({ item: "External Web Presence", status: "✗", points: 0 });
  }

  return {
    score: Math.round(score),
    details,
    title: "Social Proof"
  };
}

function generateSuggestions(categories) {
  const suggestions = [];

  // Profile completeness suggestions
  if (categories.profileCompleteness.score < 80) {
    suggestions.push({
      priority: "high",
      category: "Profile Setup",
      text: "Complete your profile with a clear profile picture, compelling bio, and external link to maximize discoverability."
    });
  }

  // Bio optimization suggestions
  if (categories.bioOptimization.score < 70) {
    suggestions.push({
      priority: "high",
      category: "Bio Optimization",
      text: "Optimize your bio with relevant keywords, emojis, and a clear call-to-action to increase engagement."
    });
  }

  // Content strategy suggestions
  if (categories.contentStrategy.score < 70) {
    suggestions.push({
      priority: "medium",
      category: "Content Strategy",
      text: "Use 5-15 relevant hashtags per post and maintain consistent posting schedule for better reach."
    });
  }

  // Engagement suggestions
  if (categories.engagement.score < 60) {
    suggestions.push({
      priority: "medium",
      category: "Engagement",
      text: "Focus on creating quality content that resonates with your audience to improve engagement metrics."
    });
  }

  // Social proof suggestions
  if (categories.socialProof.score < 50) {
    suggestions.push({
      priority: "low",
      category: "Social Proof",
      text: "Build your online presence with a website or blog to establish credibility and drive traffic."
    });
  }

  return suggestions;
}