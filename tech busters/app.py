from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    forum = data.get("forum", "").strip()
    order_type = data.get("orderType", "").strip()
    relief = data.get("relief", "").strip()
    statute = data.get("statute", "").strip()
    facts = data.get("facts", "").strip()

    if not facts:
        return jsonify({
            "success": False,
            "error": "Please enter brief facts to analyze the legal issue."
        }), 400

    if forum == "National Commission" and order_type == "Appellate order" and statute == "Consumer Protection Act, 2019":
        issue = "Maintainability of a writ petition under Article 227 against a National Commission appellate order."
        plain = (
            "This appears to be a consumer law procedural issue. The user wants to know whether the High Court "
            "can exercise supervisory jurisdiction over a National Commission order and how that interacts with "
            "the statutory remedy structure."
        )
        next_step = (
            "Review the exact order passed by the National Commission, verify whether a statutory appeal route is available, "
            "and then assess Article 227 maintainability before filing."
        )
        laws = [
            "Article 227 of the Constitution of India",
            "Section 58 of the Consumer Protection Act, 2019",
            "Section 67 of the Consumer Protection Act, 2019"
        ]
    elif forum == "National Commission" and order_type == "Execution-related order":
        issue = "Challenge route for execution-related order and maintainability concerns."
        plain = (
            "Execution-stage consumer orders may not follow the same remedy path as a regular appellate order. "
            "The correct route depends on the nature of the proceeding and the order challenged."
        )
        next_step = (
            "Confirm whether the order arose in execution proceedings, then verify whether appeal, revision, or supervisory remedy applies."
        )
        laws = [
            "Consumer Protection Act, 2019",
            "Execution procedure principles",
            "Article 227 of the Constitution of India"
        ]
    elif forum == "State Commission":
        issue = "Forum hierarchy issue and possible route to the National Commission."
        plain = (
            "This looks like a consumer forum hierarchy problem. The key question is whether the matter should first move to the National Commission "
            "before considering a constitutional remedy."
        )
        next_step = (
            "Check whether the order is appealable to the National Commission first, and only after that evaluate higher remedies."
        )
        laws = [
            "Consumer Protection Act, 2019",
            "National Commission appellate structure",
            "Article 227 of the Constitution of India"
        ]
    else:
        issue = "Consumer procedural remedy-path issue after commission order."
        plain = (
            "The facts suggest that the user needs help identifying the correct forum, the stage of the case, and the proper legal remedy."
        )
        next_step = (
            "Map the case stage, identify the commission involved, and compare appeal, revision, and writ-based options."
        )
        laws = [
            "Consumer Protection Act, 2019",
            "Forum hierarchy principles",
            "Article 227 of the Constitution of India"
        ]

    return jsonify({
        "success": True,
        "issue": issue,
        "plain": plain,
        "next_step": next_step,
        "laws": laws,
        "relief": relief
    })

if __name__ == "__main__":
    app.run(debug=True)