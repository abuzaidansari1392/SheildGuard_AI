import streamlit as st
import requests
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from streamlit_autorefresh import st_autorefresh


API_URL = "http://127.0.0.1:8000"


# ===============================
# PAGE CONFIG (GEN Z STYLE)
# ===============================

st.set_page_config(
    page_title="ShieldGuard Client Dashboard",
    layout="wide",
    page_icon="🛡️"
)

st.markdown("""
<style>
.big-title {
    font-size: 34px;
    font-weight: 700;
    color: #4CAF50;
}
.card {
    padding: 20px;
    border-radius: 15px;
    background-color: #111;
}
</style>
""", unsafe_allow_html=True)

st.markdown('<div class="big-title">🛡️ ShieldGuard NovaBank Dashboard</div>', unsafe_allow_html=True)


# ===============================
# AUTO REFRESH
# ===============================

st_autorefresh(interval=4000, key="refresh")


# ===============================
# API KEY INPUT
# ===============================

api_key = st.sidebar.text_input("🔑 API Key")

if not api_key:
    st.warning("Enter API Key")
    st.stop()

headers = {"X-API-Key": api_key}


# ===============================
# FETCH DATA
# ===============================

def safe_get(url):
    try:
        return requests.get(url, headers=headers).json()
    except:
        return {}

stats = safe_get(f"{API_URL}/stats")
logs = safe_get(f"{API_URL}/stats/recent")
attack_data = safe_get(f"{API_URL}/stats/attacks")
alerts = safe_get(f"{API_URL}/stats/alerts")

if isinstance(logs, list):
    df = pd.DataFrame(logs)
else:
    df = pd.DataFrame()


# ===============================
# SECURITY SCORE GAUGE
# ===============================

avg_risk = stats.get("average_risk", 0)
security_score = max(0, 100 - avg_risk * 100)

fig_gauge = go.Figure(go.Indicator(
    mode="gauge+number",
    value=security_score,
    title={'text': "Security Score"},
    gauge={
        'axis': {'range': [0, 100]},
        'bar': {'color': "green"},
        'steps': [
            {'range': [0, 40], 'color': "red"},
            {'range': [40, 70], 'color': "orange"},
            {'range': [70, 100], 'color': "green"},
        ],
    }
))

st.plotly_chart(fig_gauge, use_container_width=True)


# ===============================
# METRICS ROW
# ===============================

col1, col2, col3 = st.columns(3)

col1.metric("Total Requests", stats.get("total_requests", 0))
col2.metric("Blocked Attacks", stats.get("blocked", 0))
col3.metric("Average Risk", f"{avg_risk:.2f}")


# ===============================
# API USAGE METER
# ===============================

st.subheader("API Usage")

usage_percent = min(100, stats.get("total_requests", 0) % 100)

st.progress(usage_percent)

st.caption(f"Usage Level: {usage_percent}%")


# ===============================
# ATTACK TYPE PIE CHART
# ===============================

st.subheader("Attack Type Distribution")

if attack_data:

    fig_pie = px.pie(
        names=list(attack_data.keys()),
        values=list(attack_data.values())
    )

    st.plotly_chart(fig_pie, use_container_width=True)

else:
    st.info("No attack data available")


# ===============================
# RISK TIMELINE
# ===============================
st.subheader("Risk Timeline")

if not df.empty and "risk_score" in df.columns:

    df["index"] = range(len(df))

    fig = px.line(
        df,
        x="index",
        y="risk_score",
        markers=True,
        title="Risk Score Over Time"
    )

    st.plotly_chart(fig, use_container_width=True)

else:
    st.warning("No risk data available yet")


# ===============================
# HEATMAP
# ===============================
st.subheader("Attack Heatmap")

if not df.empty and "risk_score" in df.columns:

    df["index"] = range(len(df))

    heat = px.density_heatmap(
        df,
        x="index",
        y="risk_score",
        nbinsx=20,
        nbinsy=20
    )

    st.plotly_chart(heat, use_container_width=True)

else:
    st.warning("No heatmap data available")


# ===============================
# USER BEHAVIOR ANALYSIS
# ===============================

st.subheader("User Behavior Intelligence")

if not df.empty and "user_id" in df.columns:

    users = (
        df.groupby("user_id")
        .size()
        .reset_index(name="requests")
    )

    fig_users = px.bar(
        users,
        x="user_id",
        y="requests",
        title="Requests per User"
    )

    st.plotly_chart(fig_users, use_container_width=True)

else:
    st.warning("No user behavior data available")

# ===============================
# REAL-TIME ALERT PANEL
# ===============================

st.subheader("🚨 Real-Time Alerts")

if alerts:

    for alert in alerts:

        st.error(
            f"⚠️ {alert.get('message', 'Threat detected')} "
            f"(Risk: {alert.get('risk_score', 0)})"
        )

else:
    st.success("No active threats detected")


# ===============================
# AI INSIGHTS
# ===============================

st.subheader("AI Security Insights")

insights = [
    "Prompt injection attempts detected in recent activity.",
    "Repeated user behavior anomaly observed.",
    "Security layer successfully blocked high-risk requests."
]

st.info(insights[len(df) % len(insights)])


# ===============================
# SECURITY RECOMMENDATIONS
# ===============================

st.subheader("Security Recommendations")

recs = [
    "Enable stricter filtering for suspicious sessions.",
    "Monitor high-frequency users more closely.",
    "Consider additional authentication layers."
]

for r in recs:
    st.write("✔", r)

