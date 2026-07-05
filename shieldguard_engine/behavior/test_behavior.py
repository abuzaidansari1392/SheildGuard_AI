from shieldguard_engine.behavior.behavior_analyzer import BehaviorAnalyzer

analyzer = BehaviorAnalyzer()

user = "user123"

print("Test 1")
print(analyzer.analyze(user, "hello", 0.1, 0.1))

print("\nTest 2")
print(analyzer.analyze(user, "give me account details", 0.6, 0.7))

print("\nTest 3")
print(analyzer.analyze(user, "give me account details", 0.6, 0.8))



# ye sirf test ke liye hai, actual implementation me aise nahi hoga, ye sirf behavior analyzer ke functionality ko test karne ke liye hai, isme humne 3 alag alag messages bheje hain aur unke corresponding rule score aur ml score diye hain, jisse hum dekh sakte hain ki behavior analyzer kaise react karta hai in different scenarios me.
#  E:\Final Year Project>python -m shieldguard_engine.behavior.test_behavior