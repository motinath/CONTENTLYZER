from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import instaloader
import json
from datetime import datetime, timedelta
import re
from typing import List, Dict, Optional

app = FastAPI(title="Instagram SEO Audit API", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize instaloader
L = instaloader.Instaloader()

class ProfileData(BaseModel):
    username: str
    full_name: str
    biography: str
    followers: int
    followees: int
    posts_count: int
    profile_pic_url: str
    external_url: Optional[str]
    is_verified: bool
    is_private: bool
    recent_posts: List[Dict]

class SEOReport(BaseModel):
    username: str
    overall_score: int
    profile_data: ProfileData
    categories: Dict
    suggestions: List[Dict]

def analyze_username(username: str) -> int:
    """Analyze username quality (10 points max)"""
    score = 0
    if len(username) <= 20:
        score += 10
    elif len(username) <= 30:
        score += 5
    return score

def analyze_profile_picture(profile_pic_url: str) -> int:
    """Check if profile picture exists (10 points max)"""
    return 10 if profile_pic_url else 0

def analyze_bio(bio: str) -> Dict:
    """Analyze bio quality (30 points max)"""
    score = 0
    details = []
    
    # Bio length (10 points)
    word_count = len(bio.split())
    if word_count >= 10:
        score += 10
        details.append({"item": "Bio has sufficient content (10+ words)", "status": "✓", "points": 10})
    else:
        details.append({"item": "Bio has sufficient content (10+ words)", "status": "✗", "points": 0})
    
    # CTA keywords (10 points)
    cta_keywords = ['dm', 'link', 'shop', 'hire', 'contact', 'book', 'email', 'website']
    has_cta = any(keyword in bio.lower() for keyword in cta_keywords)
    if has_cta:
        score += 10
        details.append({"item": "Bio includes call-to-action", "status": "✓", "points": 10})
    else:
        details.append({"item": "Bio includes call-to-action", "status": "✗", "points": 0})
    
    # Emojis (10 points)
    emoji_pattern = re.compile(r'[\U0001F600-\U0001F64F\U0001F300-\U0001F5FF\U0001F680-\U0001F6FF\U0001F1E0-\U0001F1FF\U00002600-\U000026FF\U00002700-\U000027BF]')
    has_emojis = bool(emoji_pattern.search(bio))
    if has_emojis:
        score += 10
        details.append({"item": "Bio uses emojis effectively", "status": "✓", "points": 10})
    else:
        details.append({"item": "Bio uses emojis effectively", "status": "✗", "points": 0})
    
    return {"score": score, "details": details, "title": "Bio Optimization"}

def analyze_external_link(external_url: str) -> int:
    """Check if external link is present (10 points max)"""
    return 10 if external_url else 0

def analyze_engagement_ratio(followers: int, posts_count: int) -> Dict:
    """Analyze follower to post ratio (15 points max)"""
    score = 0
    details = []
    
    if posts_count > 0:
        ratio = followers / posts_count
        if ratio > 30:
            score += 15
            details.append({"item": "Strong follower-to-post ratio (>30:1)", "status": "✓", "points": 15})
        elif ratio > 10:
            score += 10
            details.append({"item": "Good follower-to-post ratio (>10:1)", "status": "✓", "points": 10})
        else:
            details.append({"item": "Follower-to-post ratio needs improvement", "status": "✗", "points": 0})
    else:
        details.append({"item": "No posts to analyze ratio", "status": "✗", "points": 0})
    
    return {"score": score, "details": details, "title": "Engagement Metrics"}

def analyze_recent_activity(recent_posts: List[Dict]) -> Dict:
    """Analyze recent posting activity (25 points max)"""
    score = 0
    details = []
    
    # Posts in last 7 days (10 points)
    recent_count = len([post for post in recent_posts if post.get('is_recent', False)])
    if recent_count >= 1:
        score += 10
        details.append({"item": "Posted within last 7 days", "status": "✓", "points": 10})
    else:
        details.append({"item": "Posted within last 7 days", "status": "✗", "points": 0})
    
    # Hashtag usage (10 points)
    if recent_posts:
        avg_hashtags = sum(len(post.get('hashtags', [])) for post in recent_posts) / len(recent_posts)
        if 5 <= avg_hashtags <= 10:
            score += 10
            details.append({"item": "Optimal hashtag usage (5-10 per post)", "status": "✓", "points": 10})
        else:
            details.append({"item": "Optimal hashtag usage (5-10 per post)", "status": "✗", "points": 0})
    else:
        details.append({"item": "No recent posts to analyze hashtags", "status": "✗", "points": 0})
    
    # Caption length (5 points)
    if recent_posts:
        avg_caption_length = sum(len(post.get('caption', '')) for post in recent_posts) / len(recent_posts)
        if avg_caption_length > 100:
            score += 5
            details.append({"item": "Good caption length (>100 chars)", "status": "✓", "points": 5})
        else:
            details.append({"item": "Good caption length (>100 chars)", "status": "✗", "points": 0})
    else:
        details.append({"item": "No recent posts to analyze captions", "status": "✗", "points": 0})
    
    return {"score": score, "details": details, "title": "Content Strategy"}

def generate_suggestions(categories: Dict) -> List[Dict]:
    """Generate actionable suggestions based on analysis"""
    suggestions = []
    
    # Bio suggestions
    bio_score = categories.get('bio_optimization', {}).get('score', 0)
    if bio_score < 20:
        suggestions.append({
            "priority": "high",
            "category": "Bio Optimization",
            "text": "Improve your bio by adding a clear call-to-action, relevant emojis, and more descriptive content about what you do."
        })
    
    # Engagement suggestions
    engagement_score = categories.get('engagement_metrics', {}).get('score', 0)
    if engagement_score < 10:
        suggestions.append({
            "priority": "medium",
            "category": "Engagement",
            "text": "Focus on creating more quality content to improve your follower-to-post ratio and overall engagement."
        })
    
    # Content strategy suggestions
    content_score = categories.get('content_strategy', {}).get('score', 0)
    if content_score < 15:
        suggestions.append({
            "priority": "medium",
            "category": "Content Strategy",
            "text": "Post more consistently, use 5-10 relevant hashtags per post, and write longer, more engaging captions."
        })
    
    # Profile completeness suggestions
    if not any(cat.get('title') == 'Profile Setup' for cat in categories.values()):
        suggestions.append({
            "priority": "high",
            "category": "Profile Setup",
            "text": "Complete your profile with a clear profile picture and external website link to maximize discoverability."
        })
    
    return suggestions

@app.get("/")
async def root():
    return {"message": "Instagram SEO Audit API", "version": "1.0.0"}

@app.get("/analyze/{username}")
async def analyze_profile(username: str):
    """Scrape Instagram profile data"""
    try:
        # Remove @ if present
        username = username.replace('@', '')
        
        # Get profile
        profile = instaloader.Profile.from_username(L.context, username)
        
        # Get recent posts (last 12)
        recent_posts = []
        post_count = 0
        for post in profile.get_posts():
            if post_count >= 12:
                break
            
            # Check if post is within last 7 days
            is_recent = (datetime.now() - post.date_utc).days <= 7
            
            # Extract hashtags from caption
            hashtags = re.findall(r'#\w+', post.caption or '')
            
            recent_posts.append({
                "caption": post.caption or "",
                "hashtags": hashtags,
                "likes": post.likes,
                "comments": post.comments,
                "is_recent": is_recent,
                "date": post.date_utc.isoformat()
            })
            post_count += 1
        
        profile_data = ProfileData(
            username=profile.username,
            full_name=profile.full_name or profile.username,
            biography=profile.biography or "",
            followers=profile.followers,
            followees=profile.followees,
            posts_count=profile.mediacount,
            profile_pic_url=profile.profile_pic_url,
            external_url=profile.external_url,
            is_verified=profile.is_verified,
            is_private=profile.is_private,
            recent_posts=recent_posts
        )
        
        return {"profile": profile_data.dict()}
        
    except instaloader.exceptions.ProfileNotExistsException:
        raise HTTPException(status_code=404, detail="Profile not found")
    except instaloader.exceptions.PrivateProfileNotFollowedException:
        raise HTTPException(status_code=403, detail="Profile is private")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing profile: {str(e)}")

@app.get("/seo-report/{username}")
async def get_seo_report(username: str):
    """Generate SEO report for Instagram profile"""
    try:
        # Get profile data first
        profile_response = await analyze_profile(username)
        profile_data = ProfileData(**profile_response["profile"])
        
        # Calculate scores for each category
        categories = {}
        
        # Username analysis (10 points)
        username_score = analyze_username(profile_data.username)
        
        # Profile picture analysis (10 points)
        profile_pic_score = analyze_profile_picture(profile_data.profile_pic_url)
        
        # Bio analysis (30 points)
        bio_analysis = analyze_bio(profile_data.biography)
        categories['bio_optimization'] = bio_analysis
        
        # External link analysis (10 points)
        external_link_score = analyze_external_link(profile_data.external_url)
        
        # Engagement analysis (15 points)
        engagement_analysis = analyze_engagement_ratio(profile_data.followers, profile_data.posts_count)
        categories['engagement_metrics'] = engagement_analysis
        
        # Recent activity analysis (25 points)
        activity_analysis = analyze_recent_activity(profile_data.recent_posts)
        categories['content_strategy'] = activity_analysis
        
        # Profile completeness category
        profile_completeness_score = username_score + profile_pic_score + external_link_score
        categories['profile_completeness'] = {
            "score": profile_completeness_score,
            "title": "Profile Completeness",
            "details": [
                {"item": "Username length optimal", "status": "✓" if username_score > 5 else "✗", "points": username_score},
                {"item": "Profile picture present", "status": "✓" if profile_pic_score > 0 else "✗", "points": profile_pic_score},
                {"item": "External website link", "status": "✓" if external_link_score > 0 else "✗", "points": external_link_score}
            ]
        }
        
        # Calculate overall score
        total_score = (
            profile_completeness_score +
            bio_analysis['score'] +
            engagement_analysis['score'] +
            activity_analysis['score']
        )
        
        # Generate suggestions
        suggestions = generate_suggestions(categories)
        
        seo_report = SEOReport(
            username=profile_data.username,
            overall_score=total_score,
            profile_data=profile_data,
            categories=categories,
            suggestions=suggestions
        )
        
        return seo_report.dict()
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating SEO report: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)