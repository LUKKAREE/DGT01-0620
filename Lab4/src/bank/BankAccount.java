package bank;

public class BankAccount {
	private double b;
public void setBalance(double amount) {
	b = amount;
}
	public double getBalance() {
	
		return b;
	}
	public void withdraw(double amount) {
		if(amount<b) {
			b = b-amount;
		}else {
			System.out.println("ไปเติมเงินไป๊");
		}
	}
	public void deposit(double amount) {
		b = b+amount;
	}
}
