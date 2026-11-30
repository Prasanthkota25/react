package com.sp.RestApi.Usercontroller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.sp.RestApi.Userentity.Student;
import com.sp.RestApi.Userrespiratory.Studentrepository;

@CrossOrigin(origins = "*")
@RestController
public class StudentController {

	@Autowired
	Studentrepository repo;

	// get all the Students ...
	// localhost:9090:students...

	@GetMapping("/students")
	public List<Student> getAllStudents() {
		List<Student> studetns = repo.findAll();
		return studetns;
	}

	@GetMapping("/students/{id}")
	public Student getStudent(@PathVariable int id) {
		Student student = repo.findById(id).orElse(null);
		return student;
	}

	@PostMapping("/students")
	@ResponseStatus(code = HttpStatus.CREATED)
	public Student createStudent(@RequestBody Student student) {
		return repo.save(student);
	}

	@PutMapping("/students/update/{id}")
	public Student updateStudents(@PathVariable int id) {
		Student student = repo.findById(id).get();
		student.setName("Kl Rahul");
		student.setPercentage(90);
		repo.save(student);
		return student;
	}

	@DeleteMapping("/student/delete/{id}")
	public void removeStudent(@PathVariable int id) {
		Student student = repo.findById(id).get();
		repo.delete(student);
	}
}
