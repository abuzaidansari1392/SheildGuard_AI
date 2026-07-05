#(env0.3) E:\Final Year Project>streamlit run system_dashboard/dashboard/app.py
'''
import streamlit as st
import requests
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import time


API_URL = "http://127.0.0.1:8000"

st.set_page_config(
    page_title="ShieldGuard Dashboard",
    layout="wide",
    page_icon="🛡️"
)

st.title("🛡️ ShieldGuard Security Command Center")


# ==========================
# AUTO REFRESH
# ==========================

refresh = st.sidebar.slider("Refresh Interval (sec)", 2, 30, 5)

if "last_refresh" not in st.session_state:
    st.session_state.last_refresh = time.time()

if time.time() - st.session_state.last_refresh > refresh:
    st.session_state.last_refresh = time.time()
    st.rerun()


# ==========================
# FETCH DATA
# ==========================

stats = requests.get(f"{API_URL}/stats").json()
logs = requests.get(f"{API_URL}/stats/recent?limit=50").json()

df = pd.DataFrame(logs)


# ==========================
# METRICS
# ==========================

col1, col2, col3, col4 = st.columns(4)

col1.metric("Total Requests", stats["total_requests"])
col2.metric("Blocked", stats["blocked"])
col3.metric("Sanitized", stats["sanitized"])
col4.metric("Avg Risk", stats["average_risk"])


# ==========================
# RISK GAUGE
# ==========================

gauge = go.Figure(go.Indicator(
    mode="gauge+number",
    value=stats["average_risk"],
    title={"text": "Average Risk"},
    gauge={
        "axis": {"range": [0, 1]},
        "bar": {"color": "red"}
    }
))

st.plotly_chart(gauge, use_container_width=True)







# ==========================
# ALERT SYSTEM
# ==========================

st.subheader("🚨 Threat Alerts")

if not df.empty:

    high_risk = df[df["risk_score"] > 0.7]

    if not high_risk.empty:
        st.error(f"⚠️ {len(high_risk)} High Risk Events Detected")
        st.dataframe(high_risk)
    else:
        st.success("No critical threats detected")


# ==========================
# CHARTS
# ==========================

if not df.empty:

    colA, colB = st.columns(2)

    # Decision Distribution
    fig1 = px.pie(
        df,
        names="decision",
        title="Decision Distribution"
    )

    colA.plotly_chart(fig1, use_container_width=True)

    # Risk Trend
    fig2 = px.line(
        df,
        y="risk_score",
        title="Risk Trend"
    )

    colB.plotly_chart(fig2, use_container_width=True)


# ==========================
# HEATMAP
# ==========================

st.subheader("🔥 Attack Heatmap")

if not df.empty:

    df["index"] = range(len(df))

    heat = px.density_heatmap(
        df,
        x="index",
        y="risk_score",
        title="Risk Intensity"
    )

    st.plotly_chart(heat, use_container_width=True)


# ==========================
# USER BEHAVIOR
# ==========================

st.subheader("👤 Suspicious Users")

if not df.empty and "user_id" in df.columns:

    user_counts = df.groupby("user_id").size().reset_index(name="requests")

    suspicious = user_counts[user_counts["requests"] > 3]

    if not suspicious.empty:
        st.warning("Suspicious activity detected")
        st.dataframe(suspicious)
    else:
        st.info("No suspicious users")


# ==========================
# RECENT LOGS
# ==========================

st.subheader("📜 Recent Activity")

if not df.empty:
    st.dataframe(df, use_container_width=True)
else:
    st.info("No logs available")


# ==========================
# TEST PANEL
# ==========================

st.subheader("🧪 Test Message")

message = st.text_input("Enter message")
api_key = st.text_input("API Key")

if st.button("Analyze"):

    response = requests.post(
        f"{API_URL}/analyze",
        headers={"X-API-KEY": api_key},
        json={
            "message": message,
            "user_id": "dashboard_user"
        }
    )

    if response.status_code == 200:

        result = response.json()["data"]

        st.success("Analysis Complete")

        st.write("Decision:", result["decision"])
        st.write("Risk Score:", result["risk_score"])

        st.subheader("Explanation")

        for line in result["explanation"]:
            st.write("•", line)

    else:
        st.error(response.text)
'''
import streamlit as st
import requests
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import time

API_URL = "http://127.0.0.1:8000"

st.set_page_config(
    page_title="ShieldGuard Dashboard",
    layout="wide",
    page_icon="🛡️"
)

st.title("🛡️ ShieldGuard Security Command Center")

# ==========================
# AUTO REFRESH
# ==========================
refresh = st.sidebar.slider("Refresh Interval (sec)", 2, 30, 5)

if "last_refresh" not in st.session_state:
    st.session_state.last_refresh = time.time()

if time.time() - st.session_state.last_refresh > refresh:
    st.session_state.last_refresh = time.time()
    st.rerun()

# ==========================
# FETCH DATA (SAFE)
# ==========================
try:
    stats_res = requests.get(f"{API_URL}/stats")
    logs_res = requests.get(f"{API_URL}/stats/recent?limit=50")

    stats = stats_res.json()
    logs = logs_res.json()

    # handle nested API response
    if isinstance(stats, dict) and "data" in stats:
        stats = stats["data"]

    if isinstance(logs, dict) and "data" in logs:
        logs = logs["data"]

except Exception as e:
    st.error("🚨 Backend server not running or API error")
    st.stop()

df = pd.DataFrame(logs if isinstance(logs, list) else [])

# ==========================
# METRICS (SAFE)
# ==========================
col1, col2, col3, col4 = st.columns(4)

col1.metric("Total Requests", stats.get("total_requests", 0))
col2.metric("Blocked", stats.get("blocked", 0))
col3.metric("Sanitized", stats.get("sanitized", 0))
col4.metric("Avg Risk", stats.get("average_risk", 0))

# ==========================
# RISK GAUGE
# ==========================
gauge = go.Figure(go.Indicator(
    mode="gauge+number",
    value=stats.get("average_risk", 0),
    title={"text": "Average Risk"},
    gauge={
        "axis": {"range": [0, 1]},
        "bar": {"color": "red"}
    }
))

st.plotly_chart(gauge, use_container_width=True)

# ==========================
# ALERT SYSTEM
# ==========================
st.subheader("🚨 Threat Alerts")

if not df.empty and "risk_score" in df.columns:

    high_risk = df[df["risk_score"] > 0.7]

    if not high_risk.empty:
        st.error(f"⚠️ {len(high_risk)} High Risk Events Detected")
        st.dataframe(high_risk)
    else:
        st.success("No critical threats detected")

# ==========================
# CHARTS
# ==========================
if not df.empty:

    colA, colB = st.columns(2)

    if "decision" in df.columns:
        fig1 = px.pie(df, names="decision", title="Decision Distribution")
        colA.plotly_chart(fig1, use_container_width=True)

    if "risk_score" in df.columns:
        fig2 = px.line(df, y="risk_score", title="Risk Trend")
        colB.plotly_chart(fig2, use_container_width=True)

# ==========================
# HEATMAP
# ==========================
st.subheader("🔥 Attack Heatmap")

if not df.empty and "risk_score" in df.columns:

    df["index"] = range(len(df))

    heat = px.density_heatmap(
        df,
        x="index",
        y="risk_score",
        title="Risk Intensity"
    )

    st.plotly_chart(heat, use_container_width=True)

# ==========================
# USER BEHAVIOR
# ==========================
st.subheader("👤 Suspicious Users")

if not df.empty and "user_id" in df.columns:

    user_counts = df.groupby("user_id").size().reset_index(name="requests")
    suspicious = user_counts[user_counts["requests"] > 3]

    if not suspicious.empty:
        st.warning("Suspicious activity detected")
        st.dataframe(suspicious)
    else:
        st.info("No suspicious users")

# ==========================
# RECENT LOGS
# ==========================
st.subheader("📜 Recent Activity")

if not df.empty:
    st.dataframe(df, use_container_width=True)
else:
    st.info("No logs available")

# ==========================
# TEST PANEL
# ==========================
st.subheader("🧪 Test Message")

message = st.text_input("Enter message")
api_key = st.text_input("API Key")

if st.button("Analyze"):

    try:
        response = requests.post(
            f"{API_URL}/analyze",
            headers={"X-API-KEY": api_key},
            json={
                "message": message,
                "user_id": "dashboard_user"
            }
        )

        if response.status_code == 200:

            result = response.json().get("data", {})

            st.success("Analysis Complete")

            st.write("Decision:", result.get("decision", "N/A"))
            st.write("Risk Score:", result.get("risk_score", 0))

            st.subheader("Explanation")

            for line in result.get("explanation", []):
                st.write("•", line)

        else:
            st.error(response.text)

    except Exception:
        st.error("🚨 Failed to connect to backend")