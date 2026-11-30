package com.infinite.bizx.UserEntity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class UserEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String firstname;
	private String lastname;
	private String username;
	private String password;
	private String phonenumber;
	private String gmailid;

	public UserEntity() {
	}

	public UserEntity(String firstname, String lastname, String username, String password, String phonenumber,
			String gmailid) {
		super();
		this.firstname = firstname;
		this.lastname = lastname;
		this.username = username;
		this.password = password;
		this.phonenumber = phonenumber;
		this.gmailid = gmailid;
	}

	public String getFirstname() {
		return firstname;
	}

	public void setFirstname(String firstname) {
		this.firstname = firstname;
	}

	public String getLastname() {
		return lastname;
	}

	public void setLastname(String lastname) {
		this.lastname = lastname;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getPhonenumber() {
		return phonenumber;
	}

	public void setPhonenumber(String phonenumber) {
		this.phonenumber = phonenumber;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getGmailid() {
		return gmailid;
	}

	public void setGmailid(String gmailid) {
		this.gmailid = gmailid;
	}

	@Override
	public String toString() {
		return "UserEntity [firstname=" + firstname + ", lastname=" + lastname + ", username=" + username
				+ ", password=" + password + ", phonenumber=" + phonenumber + ", gmailid=" + gmailid + "]";
	}

}
