import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from "react-native";

export default function App() {
  const [balance, setBalance] = useState(12500);
  const [activeTab, setActiveTab] = useState("Home");

  const money = (amount) =>
    `৳ ${amount.toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const action = (title) => {
    Alert.alert(title, `${title} feature is ready for setup.`);
  };

  const services = [
    { icon: "📱", title: "Mobile Recharge" },
    { icon: "💡", title: "Electricity" },
    { icon: "🌐", title: "Internet Bill" },
    { icon: "🎓", title: "Education" },
    { icon: "🚌", title: "Transport" },
    { icon: "⋯", title: "More Services" },
  ];

  const transactions = [
    { icon: "↓", title: "Money Added", date: "Today, 10:30 AM", amount: "+ ৳ 2,000" },
    { icon: "↑", title: "Payment", date: "Yesterday, 7:45 PM", amount: "- ৳ 850" },
    { icon: "↑", title: "Send Money", date: "Yesterday, 2:15 PM", amount: "- ৳ 500" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#006A4E" />

      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>DeshWallet</Text>
            <Text style={styles.welcome}>Welcome back 👋</Text>
          </View>

          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => setActiveTab("Profile")}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balance}>{money(balance)}</Text>

            <View style={styles.balanceBottom}>
              <Text style={styles.accountText}>DeshWallet Balance</Text>
              <View style={styles.secureBadge}>
                <Text style={styles.secureText}>✓ Secure</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => action("Scan QR & Pay")}
          >
            <View style={styles.scanIconBox}>
              <Text style={styles.scanIcon}>▦</Text>
            </View>
            <View style={styles.scanTextBox}>
              <Text style={styles.scanTitle}>Scan QR & Pay</Text>
              <Text style={styles.scanSubtitle}>
                Pay at shops and businesses
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickButton}
              onPress={() => action("Add Money")}
            >
              <View style={[styles.quickIcon, styles.greenIcon]}>
                <Text style={styles.quickIconText}>+</Text>
              </View>
              <Text style={styles.quickTitle}>Add Money</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickButton}
              onPress={() => action("Send Money")}
            >
              <View style={[styles.quickIcon, styles.redIcon]}>
                <Text style={styles.quickIconText}>↑</Text>
              </View>
              <Text style={styles.quickTitle}>Send Money</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Services</Text>
            <TouchableOpacity onPress={() => action("All Services")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.servicesGrid}>
            {services.map((service, index) => (
              <TouchableOpacity
                key={index}
                style={styles.serviceItem}
                onPress={() => action(service.title)}
              >
                <View style={styles.serviceIcon}>
                  <Text style={styles.serviceEmoji}>{service.icon}</Text>
                </View>
                <Text style={styles.serviceTitle}>{service.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity
              onPress={() => action("Transaction History")}
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.transactionCard}>
            {transactions.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.transaction,
                  index !== transactions.length - 1 &&
                    styles.transactionBorder,
                ]}
              >
                <View style={styles.transactionIcon}>
                  <Text style={styles.transactionIconText}>{item.icon}</Text>
                </View>

                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>{item.title}</Text>
                  <Text style={styles.transactionDate}>{item.date}</Text>
                </View>

                <Text
                  style={[
                    styles.transactionAmount,
                    item.amount.startsWith("+")
                      ? styles.amountGreen
                      : styles.amountRed,
                  ]}
                >
                  {item.amount}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.securityCard}>
            <View style={styles.securityIcon}>
              <Text style={styles.securityEmoji}>🛡️</Text>
            </View>
            <View style={styles.securityInfo}>
              <Text style={styles.securityTitle}>Your money is protected</Text>
              <Text style={styles.securityText}>
                DeshWallet security keeps your account protected.
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab("Home")}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === "Home" && styles.activeNavText,
              ]}
            >
              ⌂
            </Text>
            <Text
              style={[
                styles.navText,
                activeTab === "Home" && styles.activeNavText,
              ]}
            >
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => action("Payments")}
          >
            <Text style={styles.navIcon}>▦</Text>
            <Text style={styles.navText}>Pay</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.centerScan}
            onPress={() => action("Scan QR & Pay")}
          >
            <Text style={styles.centerScanIcon}>▦</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => action("Transactions")}
          >
            <Text style={styles.navIcon}>↕</Text>
            <Text style={styles.navText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setActiveTab("Profile")}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === "Profile" && styles.activeNavText,
              ]}
            >
              👤
            </Text>
            <Text
              style={[
                styles.navText,
                activeTab === "Profile" && styles.activeNavText,
              ]}
            >
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F5F8F6",
  },

  container: {
    flex: 1,
    backgroundColor: "#F5F8F6",
  },

  header: {
    backgroundColor: "#006A4E",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brand: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
  },

  welcome: {
    color: "#D8F0E7",
    fontSize: 13,
    marginTop: 4,
  },

  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  profileIcon: {
    fontSize: 21,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  balanceCard: {
    backgroundColor: "#006A4E",
    borderRadius: 20,
    padding: 22,
    marginTop: -5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },

  balanceLabel: {
    color: "#D7EEE6",
    fontSize: 14,
  },

  balance: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 7,
  },

  balanceBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
  },

  accountText: {
    color: "#C7E5DB",
    fontSize: 12,
  },

  secureBadge: {
    backgroundColor: "#075B46",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  secureText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  scanButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginTop: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E9E5",
  },

  scanIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#E5F5EF",
    alignItems: "center",
    justifyContent: "center",
  },

  scanIcon: {
    color: "#006A4E",
    fontSize: 29,
    fontWeight: "800",
  },

  scanTextBox: {
    flex: 1,
    marginLeft: 13,
  },

  scanTitle: {
    color: "#16352B",
    fontSize: 16,
    fontWeight: "800",
  },

  scanSubtitle: {
    color: "#788781",
    fontSize: 12,
    marginTop: 3,
  },

  arrow: {
    color: "#006A4E",
    fontSize: 28,
    fontWeight: "500",
  },

  quickRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 14,
  },

  quickButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5ECE9",
  },

  quickIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  greenIcon: {
    backgroundColor: "#E3F4EC",
  },

  redIcon: {
    backgroundColor: "#FCE7E7",
  },

  quickIconText: {
    fontSize: 25,
    fontWeight: "700",
    color: "#006A4E",
  },

  quickTitle: {
    marginTop: 8,
    color: "#263C34",
    fontSize: 13,
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#19372D",
    fontSize: 18,
    fontWeight: "800",
  },

  seeAll: {
    color: "#006A4E",
    fontSize: 13,
    fontWeight: "700",
  },

  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: "#E5ECE9",
  },

  serviceItem: {
    width: "33.333%",
    alignItems: "center",
    paddingVertical: 10,
  },

  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#EFF7F3",
    alignItems: "center",
    justifyContent: "center",
  },

  serviceEmoji: {
    fontSize: 22,
  },

  serviceTitle: {
    color: "#44564F",
    fontSize: 11,
    textAlign: "center",
    marginTop: 7,
  },

  transactionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#E5ECE9",
  },

  transaction: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },

  transactionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#EDF1EF",
  },

  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#EAF6F0",
    alignItems: "center",
    justifyContent: "center",
  },

  transactionIconText: {
    color: "#006A4E",
    fontSize: 20,
    fontWeight: "800",
  },

  transactionInfo: {
    flex: 1,
    marginLeft: 12,
  },

  transactionTitle: {
    color: "#263C34",
    fontSize: 13,
    fontWeight: "700",
  },

  transactionDate: {
    color: "#8A9792",
    fontSize: 11,
    marginTop: 4,
  },

  transactionAmount: {
    fontSize: 13,
    fontWeight: "800",
  },

  amountGreen: {
    color: "#00875A",
  },

  amountRed: {
    color: "#D64545",
  },

  securityCard: {
    backgroundColor: "#EAF6F0",
    borderRadius: 17,
    padding: 15,
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  securityIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  securityEmoji: {
    fontSize: 20,
  },

  securityInfo: {
    flex: 1,
    marginLeft: 12,
  },

  securityTitle: {
    color: "#075B46",
    fontSize: 13,
    fontWeight: "800",
  },

  securityText: {
    color: "#527267",
    fontSize: 11,
    marginTop: 3,
    lineHeight: 16,
  },

  bottomNav: {
    height: 72,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E6ECE9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 8,
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    width: 62,
  },

  navIcon: {
    fontSize: 21,
    color: "#87948F",
  },

  navText: {
    color: "#87948F",
    fontSize: 10,
    marginTop: 3,
    fontWeight: "600",
  },

  activeNavText: {
    color: "#006A4E",
    fontWeight: "800",
  },

  centerScan: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#006A4E",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -25,
    borderWidth: 5,
    borderColor: "#F5F8F6",
  },

  centerScanIcon: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
  },
});
